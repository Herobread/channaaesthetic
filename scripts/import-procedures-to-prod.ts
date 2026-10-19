import { parse } from "dotenv";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

function readEnv(filename: string): Record<string, string> {
  const fullPath = path.resolve(process.cwd(), filename);
  if (!fs.existsSync(fullPath)) return {};
  return parse(fs.readFileSync(fullPath, "utf-8"));
}

const args = process.argv.slice(2);
const isSandbox =
  args.includes("--sandbox") ||
  args.includes("sandbox") ||
  process.env.TARGET_ENV === "sandbox";

const envFile = isSandbox ? ".env.development.local" : ".env.production.local";
const loadedEnv = readEnv(envFile);

const TOKEN = loadedEnv.SQUARE_ACCESS_TOKEN || process.env.SQUARE_ACCESS_TOKEN;
const LOCATION_ID =
  loadedEnv.LOCATION_ID || process.env.LOCATION_ID || (isSandbox ? undefined : "L31YP31K1NSQS");

if (!TOKEN) {
  console.error(`❌ Missing SQUARE_ACCESS_TOKEN in ${envFile}`);
  process.exit(1);
}

const BASE_URL = isSandbox
  ? "https://connect.squareupsandbox.com"
  : "https://connect.squareup.com";

const HEADERS = {
  Authorization: `Bearer ${TOKEN}`,
  "Square-Version": "2025-02-20",
  "Content-Type": "application/json",
};

function parseDurationMs(durationStr: string): number {
  if (!durationStr || !durationStr.trim()) return 30 * 60 * 1000; // default 30 mins
  const clean = durationStr.toLowerCase().trim();
  if (clean.includes("hour")) {
    const num = parseFloat(clean) || 1;
    return Math.round(num * 60 * 60 * 1000);
  }
  const match = clean.match(/(\d+)/);
  if (match) {
    const mins = parseInt(match[1], 10);
    return mins * 60 * 1000;
  }
  return 30 * 60 * 1000;
}

function parsePricePence(priceStr: string): number {
  const cleaned = priceStr.replace(/[^0-9.]/g, "");
  const num = parseFloat(cleaned);
  if (isNaN(num)) return 0;
  return Math.round(num * 100);
}

interface ProcedureRow {
  category: string;
  name: string;
  description: string;
  price: string;
  duration: string;
}

function loadCsv(csvPath: string): ProcedureRow[] {
  const content = fs.readFileSync(csvPath, "utf-8");
  const lines = content.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length <= 1) return [];

  const rows: ProcedureRow[] = [];
  for (let i = 1; i < lines.length; i++) {
    const parts = lines[i].split("\t");
    if (!parts[1] || !parts[1].trim()) continue;
    rows.push({
      category: parts[0]?.trim() || "General",
      name: parts[1]?.trim(),
      description: parts[2]?.trim() || "",
      price: parts[3]?.trim() || "£0",
      duration: parts[4]?.trim() || "",
    });
  }
  return rows;
}

async function getActiveTeamMemberIds(): Promise<string[]> {
  try {
    const res = await fetch(`${BASE_URL}/v2/team-members/search`, {
      method: "POST",
      headers: HEADERS,
      body: JSON.stringify({
        query: {
          filter: {
            status: "ACTIVE",
          },
        },
      }),
    });
    const data = await res.json();
    return (data.team_members || []).map((m: any) => m.id);
  } catch (err) {
    console.warn("Could not query team members, proceeding without:", err);
    return [];
  }
}

async function importProcedures() {
  const envName = isSandbox ? "SANDBOX" : "PRODUCTION";
  console.log(`🚀 Starting import of procedures to Square [${envName}]...`);
  console.log(`🌐 Base URL: ${BASE_URL}`);

  const csvPath = path.resolve(process.cwd(), "procedures.csv");
  const procedures = loadCsv(csvPath);
  console.log(`📋 Read ${procedures.length} procedures from ${csvPath}`);

  const teamMemberIds = await getActiveTeamMemberIds();
  console.log(`👤 Active Team Members: ${teamMemberIds.join(", ") || "None"}`);

  // 1. Group unique categories
  const categoryNames = Array.from(new Set(procedures.map((p) => p.category)));
  console.log(`🏷️  Found ${categoryNames.length} categories:`, categoryNames);

  // 2. Fetch existing categories to avoid duplicates
  const searchCatRes = await fetch(`${BASE_URL}/v2/catalog/search`, {
    method: "POST",
    headers: HEADERS,
    body: JSON.stringify({ object_types: ["CATEGORY"] }),
  });
  const searchCatData = await searchCatRes.json();
  const existingCategories = searchCatData.objects || [];

  const categoryMap = new Map<string, string>(); // Name -> Category ID
  existingCategories.forEach((cat: any) => {
    if (cat.category_data?.name) {
      categoryMap.set(cat.category_data.name.toLowerCase(), cat.id);
    }
  });

  // Upsert categories that don't exist yet
  const categoriesToCreate = categoryNames.filter(
    (name) => !categoryMap.has(name.toLowerCase()),
  );

  if (categoriesToCreate.length > 0) {
    console.log(`Creating ${categoriesToCreate.length} new categories...`);
    const catObjects = categoriesToCreate.map((name, idx) => ({
      type: "CATEGORY",
      id: `#cat-${idx}`,
      category_data: { name },
    }));

    const catRes = await fetch(`${BASE_URL}/v2/catalog/batch-upsert`, {
      method: "POST",
      headers: HEADERS,
      body: JSON.stringify({
        idempotency_key: crypto.randomUUID(),
        batches: [{ objects: catObjects }],
      }),
    });
    const catData = await catRes.json();
    if (!catRes.ok) {
      throw new Error(`Failed to create categories: ${JSON.stringify(catData)}`);
    }

    (catData.objects || []).forEach((c: any) => {
      if (c.category_data?.name) {
        categoryMap.set(c.category_data.name.toLowerCase(), c.id);
      }
    });
  }

  // 3. Clean up any existing duplicate test items with identical names in sandbox
  const searchItemsRes = await fetch(`${BASE_URL}/v2/catalog/search`, {
    method: "POST",
    headers: HEADERS,
    body: JSON.stringify({ object_types: ["ITEM"] }),
  });
  const searchItemsData = await searchItemsRes.json();
  const existingItems = searchItemsData.objects || [];
  const existingItemNames = new Set(
    existingItems.map((o: any) => o.item_data?.name),
  );

  // 4. Build ITEM objects (skip any item already in catalog)
  const itemsToCreate = procedures
    .filter((proc) => !existingItemNames.has(proc.name))
    .map((proc, idx) => {
      const categoryId = categoryMap.get(proc.category.toLowerCase());
      const durationMs = parseDurationMs(proc.duration);
      const pricePence = parsePricePence(proc.price);

      const variationId = `#var-${idx}`;
      const itemId = `#item-${idx}`;

      return {
        type: "ITEM",
        id: itemId,
        present_at_all_locations: true,
        item_data: {
          name: proc.name,
          description: proc.description,
          product_type: "APPOINTMENTS_SERVICE",
          categories: categoryId ? [{ id: categoryId }] : [],
          variations: [
            {
              type: "ITEM_VARIATION",
              id: variationId,
              present_at_all_locations: true,
              item_variation_data: {
                name: proc.name,
                pricing_type: "FIXED_PRICING",
                price_money: {
                  amount: pricePence,
                  currency: "GBP",
                },
                service_duration: durationMs,
                available_for_booking: true,
                sellable: true,
                stockable: true,
                team_member_ids:
                  teamMemberIds.length > 0 ? teamMemberIds : undefined,
              },
            },
          ],
        },
      };
    });

  if (itemsToCreate.length === 0) {
    console.log("✓ All items already exist in catalog.");
    return;
  }

  console.log(`Items to create: ${itemsToCreate.length}`);

  // 5. Batch upsert items (chunk in batches of 40)
  const chunkSize = 40;
  let totalCreated = 0;

  for (let i = 0; i < itemsToCreate.length; i += chunkSize) {
    const chunk = itemsToCreate.slice(i, i + chunkSize);
    console.log(
      `Uploading batch ${Math.floor(i / chunkSize) + 1} (${chunk.length} items)...`,
    );

    const res = await fetch(`${BASE_URL}/v2/catalog/batch-upsert`, {
      method: "POST",
      headers: HEADERS,
      body: JSON.stringify({
        idempotency_key: crypto.randomUUID(),
        batches: [{ objects: chunk }],
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(`Batch upsert failed: ${JSON.stringify(data.errors || data)}`);
    }

    const createdCount = (data.objects || []).filter(
      (o: any) => o.type === "ITEM",
    ).length;
    totalCreated += createdCount;
    console.log(`✓ Batch successful! (${totalCreated}/${itemsToCreate.length})`);
  }

  console.log(`\n🎉 Successfully imported into Square [${envName}]!`);
}

importProcedures().catch((err) => {
  console.error("❌ Import failed:", err);
  process.exit(1);
});
