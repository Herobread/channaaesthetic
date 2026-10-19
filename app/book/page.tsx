import { ArrowRight, ShieldCheck } from "lucide-react";

const SQUARE_APPOINTMENTS_WIDGET_URL =
  "https://app.squareup.com/appointments/buyer/widget/ijk9fdirvexgmg/L31YP31K1NSQS";

export const metadata = {
  title: "Book an Appointment | Channa Aesthetic",
  description:
    "Schedule your private medical aesthetic consultation and advanced clinical procedure with Channa.",
};

export default function BookingPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-1.5 pb-2">
        <h1 className="font-serif text-2xl sm:text-3xl font-medium text-text-primary">
          Reserve Your Appointment
        </h1>
        <p className="text-caption font-sans text-text-muted font-light">
          Private medical aesthetic consultations &amp; advanced clinical procedures
        </p>
      </header>

      {/* Fallback button/link for blocked scripts or third-party iframe extensions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 rounded-card bg-surface-elevated border border-border-subtle shadow-subtle text-caption font-sans text-text-muted">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
          <span>
            If the booking calendar does not load or is blocked by browser privacy extensions, you can open our direct booking portal.
          </span>
        </div>
        <a
          href={SQUARE_APPOINTMENTS_WIDGET_URL}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-control bg-accent hover:bg-accent-hover text-text-inverted font-medium transition focus-ring shadow-subtle shrink-0"
        >
          <span>Open booking portal</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Square Hosted Appointments Iframe */}
      <div className="w-full rounded-card border border-border-subtle bg-surface-elevated shadow-subtle overflow-hidden">
        <iframe
          src={SQUARE_APPOINTMENTS_WIDGET_URL}
          title="Square Appointments Booking"
          className="w-full min-h-[800px] lg:min-h-[85vh] border-0"
          style={{
            width: "100%",
            minHeight: "85vh",
            border: "none",
          }}
          scrolling="auto"
          allow="payment; clipboard-write"
        >
          <p className="p-6 text-caption font-sans text-text-muted text-center">
            Your browser does not support embedded frames. Please{" "}
            <a
              href={SQUARE_APPOINTMENTS_WIDGET_URL}
              className="text-accent underline font-medium"
            >
              click here to book your appointment directly on Square
            </a>
            .
          </p>
        </iframe>
      </div>
    </div>
  );
}
