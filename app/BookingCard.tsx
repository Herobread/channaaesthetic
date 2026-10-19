import { ArrowUpRight, ChevronRight, Phone } from "lucide-react";

interface BookingCardProps {
  className?: string;
  id?: string;
}

const SQUARE_BOOKING_URL =
  "https://app.squareup.com/appointments/buyer/widget/ijk9fdirvexgmg/L31YP31K1NSQS";

export default function BookingCard({
  className = "",
  id = "book",
}: BookingCardProps) {
  return (
    <div
      id={id}
      className={`bg-surface-elevated rounded-card shadow-subtle border border-border-subtle ${className}`}
    >
      {/* Primary Intake Row */}
      <div className="p-6 sm:p-8 space-y-6">
        <div className="space-y-1 text-center sm:text-left">
          <h2 className="font-serif text-headline font-medium text-text-primary">
            Reserve Your Appointment
          </h2>
          <p className="font-sans text-caption text-text-muted">
            Personalized aesthetic care delivered with absolute discretion.
          </p>
        </div>

        <div>
          <a
            href={SQUARE_BOOKING_URL}
            className="w-full h-12 px-6 bg-accent hover:bg-accent-hover active:scale-[0.99] text-text-inverted rounded-control font-medium text-body flex items-center justify-center gap-2 transition-all focus-ring-accent whitespace-nowrap shadow-subtle"
          >
            <span>Book Appointment</span>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>

      {/* Dual Utility Footer Shelf */}
      <div className="px-6 sm:px-8 py-3.5 bg-surface-subtle/50 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-3 text-caption">
        <a
          href={SQUARE_BOOKING_URL}
          className="inline-flex items-center gap-1 text-text-muted hover:text-text-primary font-medium transition focus-ring rounded-xs group"
        >
          <span>View our treatment portfolio</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-accent" />
        </a>

        <a
          href="tel:+442079460921"
          className="inline-flex items-center gap-1.5 font-medium text-text-muted hover:text-text-primary transition focus-ring rounded-xs"
        >
          <Phone className="w-3.5 h-3.5 text-accent" />
          <span>Call us: +44 (0)20 7946 0921</span>
        </a>
      </div>
    </div>
  );
}
