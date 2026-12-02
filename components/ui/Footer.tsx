import Logo from "@/components/ui/Logo";
import { CheckCircle2, Heart, MapPin, Phone } from "lucide-react";
import Link from "next/link";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const SQUARE_BOOKING_URL =
  "https://app.squareup.com/appointments/buyer/widget/ijk9fdirvexgmg/L31YP31K1NSQS";

export default function Footer() {
  return (
    <footer className="w-full bg-surface-elevated border-t border-border-subtle mt-auto">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand & Mission Column */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center focus-ring rounded-control"
            >
              <Logo theme="dark" />
            </Link>
            <p className="font-serif text-title font-medium text-text-primary leading-snug">
              Channa Aesthetic &amp; Beauty
            </p>
            <p className="text-caption font-sans text-text-muted font-light leading-relaxed max-w-sm">
              Personalised aesthetic treatments, collagen stimulation, dermal
              fillers, and skin boosters delivered with care, precision, and
              natural-looking results.
            </p>
            <div className="flex items-center gap-2 pt-1 text-caption text-text-primary font-medium">
              <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
              <span>Harley Street-Trained Aesthetic Specialist</span>
            </div>
          </div>

          {/* Quick Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-serif text-title font-medium text-text-primary">
              Navigation
            </h3>
            <ul className="space-y-2 text-caption font-sans text-text-muted">
              <li>
                <Link
                  href="/"
                  className="hover:text-text-primary transition focus-ring rounded-xs py-0.5"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-text-primary transition focus-ring rounded-xs py-0.5"
                >
                  About Channa
                </Link>
              </li>
              <li>
                <a
                  href={SQUARE_BOOKING_URL}
                  className="hover:text-text-primary transition focus-ring rounded-xs py-0.5"
                >
                  Book Consultation
                </a>
              </li>
              <li>
                <a
                  href={SQUARE_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-text-primary transition focus-ring rounded-xs py-0.5 inline-flex items-center gap-1"
                >
                  <span>Treatment Portfolio</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Location Column */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-serif text-title font-medium text-text-primary">
              Clinic &amp; Appointments
            </h3>
            <ul className="space-y-2.5 text-caption font-sans text-text-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div>
                    <span className="font-medium text-text-primary">Glasgow:</span>{" "}
                    <span>1385 Dumbarton Rd, G14 9XT</span>
                  </div>
                  <div>
                    <span className="font-medium text-text-primary">London:</span>{" "}
                    <span>104 Edgware Road</span>
                  </div>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <a
                  href="tel:07818191715"
                  className="hover:text-text-primary transition focus-ring rounded-xs"
                >
                  Appointments: 07818 191715
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <InstagramIcon className="w-4 h-4 text-accent shrink-0" />
                <a
                  href="https://www.instagram.com/channa.aesthetic/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-text-primary transition focus-ring rounded-xs"
                >
                  @channa.aesthetic
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <a
                href={SQUARE_BOOKING_URL}
                className="inline-flex items-center justify-center h-10 px-4 rounded-control bg-accent hover:bg-accent-hover text-text-inverted text-caption font-medium transition focus-ring shadow-subtle"
              >
                Book Your Consultation
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Sub-shelf */}
        <div className="mt-12 pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-caption text-text-muted">
          <p>
            &copy; {new Date().getFullYear()} Channa Aesthetics Beauty. All
            rights reserved.
          </p>
          <div className="flex items-center gap-1.5">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-accent fill-accent" />
            <span>for natural skin vitality</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
