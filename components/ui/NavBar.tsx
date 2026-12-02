import Logo from "@/components/ui/Logo";
import Link from "next/link";
import { ReactNode } from "react";

const SQUARE_BOOKING_URL =
  "https://app.squareup.com/appointments/buyer/widget/ijk9fdirvexgmg/L31YP31K1NSQS";

interface NavbarProps {
  theme?: "light" | "dark";
  overlay?: boolean;
  className?: string;
  action?: "book" | "location" | ReactNode | null;
}

export default function Navbar({
  theme = "light",
  overlay = false,
  className = "",
  action = "book",
}: NavbarProps) {
  const isLight = theme === "light";

  const positionClasses = overlay
    ? "absolute top-0 left-0 right-0 bg-transparent border-transparent"
    : isLight
      ? "relative bg-surface-canvas/80 backdrop-blur-md border-border-subtle"
      : "relative bg-surface-canvas border-border-subtle";

  return (
    <header
      className={`z-20 w-full transition-colors ${positionClasses} ${className}`.trim()}
    >
      <div className="max-w-5xl mx-auto px-3.5 sm:px-6 lg:px-8 py-2.5 sm:py-4 flex items-center justify-between gap-3">
        <Link
          href="/"
          className="shrink-0 focus-ring rounded-control inline-flex items-center"
        >
          <Logo theme={theme} />
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <Link
            href="/about"
            className={`px-3 py-1.5 rounded-control font-sans text-caption font-medium transition focus-ring ${
              overlay
                ? "text-text-inverted/90 hover:text-text-inverted hover:bg-white/10"
                : "text-text-muted hover:text-text-primary hover:bg-surface-subtle"
            }`}
          >
            About
          </Link>

          {action === "book" && (
            <a
              href={SQUARE_BOOKING_URL}
              className={`h-9 sm:h-10 px-3.5 sm:px-5 rounded-control font-sans text-caption font-medium flex items-center justify-center transition focus-ring active:scale-[0.98] ${
                overlay
                  ? "bg-white/10 hover:bg-white/20 text-text-inverted backdrop-blur-sm"
                  : isLight
                    ? "bg-accent hover:bg-accent-hover text-text-inverted shadow-accent-glow"
                    : "bg-surface-dark hover:bg-accent text-text-inverted"
              }`}
            >
              Book
            </a>
          )}

          {typeof action !== "string" && action}
        </div>
      </div>
    </header>
  );
}
