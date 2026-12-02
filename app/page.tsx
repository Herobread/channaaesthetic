import Footer from "@/components/ui/Footer";
import Navbar from "@/components/ui/NavBar";
import heroBg from "@/public/DP4-Treatment.jpg";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import FounderTeaser from "./FounderTeaser";

const SQUARE_BOOKING_URL =
  "https://app.squareup.com/appointments/buyer/widget/ijk9fdirvexgmg/L31YP31K1NSQS";

export default function Home() {
  return (
    <div className="min-h-screen bg-surface-canvas text-text-primary font-sans antialiased selection:bg-accent/20 selection:text-accent flex flex-col justify-between">
      {/* 1. Header Navigation */}
      <Navbar theme="light" overlay className="absolute top-0 left-0" />

      {/* 2. Atmospheric Hero Section */}
      <section className="relative text-text-inverted pt-20 pb-12 sm:pt-28 sm:pb-20 px-4 sm:px-6 text-center overflow-hidden flex flex-col justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroBg}
            alt="Clinical Treatment"
            fill
            priority
            quality={90}
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-linear-to-b from-surface-dark/70 via-surface-dark/80 to-surface-dark/95" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <h1 className="font-serif text-display font-normal">
            Subtle Aesthetics. <br className="hidden sm:inline" />
            Undetectable Precision.
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-4 text-caption sm:text-body text-text-inverted/90 font-normal pt-1">
            <span className="tracking-wide">Harley Street Academy Trained</span>
            <span className="text-text-inverted/30 hidden sm:inline">•</span>
            <span className="tracking-wide">Glasgow Clinic</span>
            <span className="text-text-inverted/30 hidden sm:inline">•</span>
            <span className="tracking-wide">Personalised Aesthetic Care</span>
          </div>

          {/* Centered Primary CTA & Secondary Subtle Link */}
          <div className="pt-3 sm:pt-4 flex flex-col items-center justify-center gap-2.5">
            <a
              href={SQUARE_BOOKING_URL}
              className="h-12 px-7 bg-accent hover:bg-accent-hover active:scale-[0.99] text-text-inverted rounded-control font-medium text-body inline-flex items-center justify-center gap-2 transition focus-ring shadow-elevated cursor-pointer"
            >
              <span>Book Appointment</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
            <a
              href={SQUARE_BOOKING_URL}
              className="text-caption font-sans text-text-inverted/80 hover:text-text-inverted transition underline underline-offset-4 decoration-text-inverted/40 hover:decoration-text-inverted py-0.5"
            >
              Treatment Menu
            </a>
          </div>
        </div>
      </section>

      {/* 3. Founder Section Directly Beneath the Hero */}
      <main
        id="founder"
        className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-16 relative z-20 w-full"
      >
        <FounderTeaser />
      </main>

      {/* 4. Sticky Bottom Mobile CTA Bar */}
      <div className="fixed bottom-0 inset-x-0 p-3 sm:hidden bg-surface-elevated/95 backdrop-blur-md border-t border-border-subtle z-30 flex items-center justify-between gap-3 shadow-elevated">
        <div className="min-w-0">
          <p className="font-serif text-caption font-medium text-text-primary truncate">
            Channa Aesthetics
          </p>
          <p className="text-caption font-sans text-text-muted truncate">
            Glasgow &amp; London
          </p>
        </div>
        <a
          href={SQUARE_BOOKING_URL}
          className="h-10 px-4 bg-accent hover:bg-accent-hover text-text-inverted rounded-control font-medium text-caption flex items-center justify-center gap-1.5 transition focus-ring shadow-subtle shrink-0"
        >
          <span>Book Appointment</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
        </a>
      </div>

      {/* 5. Global Footer */}
      <Footer />
    </div>
  );
}
