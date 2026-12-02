import channa1 from "@/public/channa1.jpeg";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const SQUARE_BOOKING_URL =
  "https://app.squareup.com/appointments/buyer/widget/ijk9fdirvexgmg/L31YP31K1NSQS";

interface FounderTeaserProps {
  className?: string;
  id?: string;
}

export default function FounderTeaser({
  className = "",
  id = "founder",
}: FounderTeaserProps) {
  return (
    <section
      id={id}
      aria-label="Founder Introduction"
      className={`bg-surface-elevated rounded-card overflow-hidden shadow-subtle border border-border-subtle ${className}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 min-h-[520px]">
        {/* Left Column: Portrait */}
        <div className="relative md:col-span-5 min-h-[380px] sm:min-h-[460px] md:min-h-full bg-surface-dark overflow-hidden">
          <Image
            src={channa1}
            alt="Channa — Founder & Advanced Aesthetics Practitioner"
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            quality={92}
            priority
            className="object-cover object-top transition duration-700 hover:scale-[1.02]"
          />
          {/* Subtle warm luxury vignette */}
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

          {/* Micro portrait tag */}
          <div className="absolute bottom-5 inset-x-5 text-text-inverted space-y-0.5 pointer-events-none">
            <p className="font-serif text-title font-medium">Channa</p>
            <p className="text-caption font-sans text-text-inverted/90 font-light">
              Founder &amp; Harley Street-Trained Aesthetic Specialist
            </p>
          </div>
        </div>

        {/* Right Column: Editorial Summary & Actions */}
        <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-accent font-serif italic text-caption sm:text-body">
                The Face Behind Channa Aesthetics Beauty
              </span>
              <h2 className="font-serif text-headline font-medium text-text-primary tracking-tight">
                Meet Channa
              </h2>
            </div>

            <div className="space-y-3 text-body font-sans text-text-muted font-light leading-relaxed">
              <p>
                Trained at Harley Street Academy, Channa is the proud founder
                and face behind Channa Aesthetics Beauty. Guided by a lifelong
                fascination with skincare and a commitment to understanding skin
                health, collagen stimulation, dermal fillers, and skin boosters,
                she delivers personalised treatments designed to achieve
                beautiful, natural-looking results.
              </p>
              <p>
                Welcoming clients at her Glasgow centre (1385 Dumbarton Road) and
                London location (104 Edgware Road), as well as clients
                travelling from different cities and visiting from abroad, Channa
                takes the time to listen, understand individual needs, and
                provide a warm, professional experience in caring and capable
                hands.
              </p>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              <div className="flex items-center gap-2.5 p-3 rounded-control bg-surface-canvas border border-border-subtle text-caption font-medium text-text-primary">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                <span>Harley Street Academy Certified</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-control bg-surface-canvas border border-border-subtle text-caption font-medium text-text-primary">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                <span>Glasgow &amp; London Clinics • UK &amp; Global Clients</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-control bg-surface-canvas border border-border-subtle text-caption font-medium text-text-primary sm:col-span-2">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                <span>Personalised Approach &amp; Natural-Looking Results</span>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-border-subtle">
            <a
              href={SQUARE_BOOKING_URL}
              className="h-12 px-6 bg-accent hover:bg-accent-hover active:scale-[0.99] text-text-inverted rounded-control font-medium text-body flex items-center justify-center gap-2 transition focus-ring shadow-subtle shrink-0"
            >
              <span>Book Appointment</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </a>

            <Link
              href="/about"
              className="inline-flex items-center justify-center sm:justify-start gap-1.5 text-body font-medium text-text-primary hover:text-accent transition focus-ring rounded-xs py-1 group"
            >
              <span>Read Full Story</span>
              <ArrowRight className="w-4 h-4 text-accent transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
