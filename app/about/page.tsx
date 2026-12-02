import Footer from "@/components/ui/Footer";
import Navbar from "@/components/ui/NavBar";
import channa1 from "@/public/channa1.jpeg";
import {
  Calendar,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  Heart,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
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

export const metadata = {
  title: "About Channa | Channa Aesthetics Beauty",
  description:
    "Meet Channa — The Face Behind Channa Aesthetics Beauty. Harley Street Academy certified practitioner offering personalised aesthetic care, skin boosters, dermal fillers, and natural-looking results in Glasgow and London.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-surface-canvas text-text-primary font-sans antialiased selection:bg-accent/20 selection:text-accent flex flex-col justify-between">
      {/* 1. Header Navigation */}
      <Navbar theme="dark" action="book" />

      {/* 2. Editorial Header */}
      <header className="pt-8 sm:pt-12 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-8 border-b border-border-subtle/60">
        <div className="max-w-5xl mx-auto space-y-3">
          <nav aria-label="Breadcrumb" className="text-caption text-text-muted">
            <ol className="flex items-center gap-1.5">
              <li>
                <Link
                  href="/"
                  className="hover:text-text-primary transition focus-ring rounded-xs"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-border-subtle">
                /
              </li>
              <li className="text-text-primary font-medium">About Channa</li>
            </ol>
          </nav>

          <div className="space-y-2">
            <span className="text-accent font-serif italic text-caption sm:text-body">
              Founder &amp; Harley Street-Trained Aesthetic Specialist
            </span>
            <h1 className="font-serif text-display font-medium text-text-primary tracking-tight max-w-3xl leading-[1.15]">
              Meet Channa — The Face Behind Channa Aesthetics Beauty 🤍
            </h1>
          </div>
        </div>
      </header>

      {/* 3. Main Narrative Layout (Sticky Side Portrait + Editorial Chapters) */}
      <main className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Desktop Side Column (Portrait & Trust Highlights) */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="bg-surface-elevated rounded-card overflow-hidden shadow-subtle border border-border-subtle group">
              <div className="relative w-full h-[460px] sm:h-[520px] lg:h-[540px] bg-surface-dark overflow-hidden">
                <Image
                  src={channa1}
                  alt="Channa — Founder & Harley Street-Trained Aesthetic Specialist"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  quality={95}
                  priority
                  className="object-cover object-top transition duration-700 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                <div className="absolute bottom-6 inset-x-6 text-text-inverted space-y-1 pointer-events-none">
                  <p className="font-serif text-title font-medium">Channa</p>
                  <p className="text-caption font-sans text-text-inverted/90 font-light">
                    Founder of Channa Aesthetics Beauty
                  </p>
                  <div className="flex items-center gap-2 pt-1 text-caption text-accent-champagne font-medium">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>Harley Street Academy Certified</span>
                  </div>
                </div>
              </div>

              {/* Fast Facts Card Shelf */}
              <div className="p-6 space-y-4">
                <div className="space-y-3 text-caption font-sans">
                  <div className="flex items-start gap-2.5 text-text-primary">
                    <GraduationCap className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>Trained at Harley Street Academy</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-text-primary">
                    <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <div>
                      <p>Glasgow: 1385 Dumbarton Rd, G14 9XT</p>
                      <p className="text-text-muted">London: 104 Edgware Road</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 text-text-primary">
                    <Heart className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>Skin Health, Dermal Fillers &amp; Skin Boosters</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-text-primary">
                    <Phone className="w-4 h-4 text-accent shrink-0" />
                    <a
                      href="tel:07818191715"
                      className="hover:text-accent transition"
                    >
                      Appointments: 07818 191715
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5 text-text-primary">
                    <InstagramIcon className="w-4 h-4 text-accent shrink-0" />
                    <a
                      href="https://www.instagram.com/channa.aesthetic/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-accent transition"
                    >
                      @channa.aesthetic
                    </a>
                  </div>
                </div>

                <div className="pt-2 border-t border-border-subtle">
                  <a
                    href={SQUARE_BOOKING_URL}
                    className="w-full h-11 px-4 bg-accent hover:bg-accent-hover text-text-inverted rounded-control font-medium text-caption flex items-center justify-center gap-2 transition focus-ring shadow-subtle"
                  >
                    <Calendar className="w-4 h-4 shrink-0" />
                    <span>Book Your Consultation</span>
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Column: Editorial Chapters */}
          <article className="lg:col-span-7 space-y-12 sm:space-y-16">
            {/* Chapter 1 */}
            <section
              aria-labelledby="chapter-1"
              className="space-y-4 scroll-mt-28"
            >
              <div className="space-y-1">
                <span className="text-accent font-serif italic text-caption sm:text-body">
                  Chapter 01
                </span>
                <h2
                  id="chapter-1"
                  className="font-serif text-headline font-medium text-text-primary tracking-tight"
                >
                  A Lifelong Passion for Skin &amp; Hands-On Care
                </h2>
              </div>
              <div className="space-y-4 text-body font-sans text-text-muted font-light leading-relaxed">
                <p>
                  My name is Channa, and I am the proud founder of Channa
                  Aesthetics Beauty, a business that means so much more to me
                  than just a career. It is my passion, my pride and joy, and a
                  dream I have worked hard to turn into reality. Every step of
                  my journey has shaped the practitioner I am today, and I feel
                  incredibly proud to be doing something I genuinely love.
                </p>
                <p>
                  From a very young age, I have always been fascinated by
                  skincare, facials, and the beauty industry. I was naturally
                  drawn to understanding the skin, how it works, what it needs,
                  and how the right treatments can help improve its appearance
                  and overall health. Even when exploring different areas of
                  education and career paths, I always found myself returning to
                  practical, hands-on work. Deep down, I knew that working
                  closely with people and helping them feel confident in
                  themselves was something I truly wanted to pursue.
                </p>
                <p>
                  Before establishing my own business, I worked at Boots, where
                  I genuinely loved my job and enjoyed interacting with
                  customers. I valued the experience I gained and the
                  opportunity to connect with people, but I always felt that
                  something was missing. I knew I had more to offer and wanted
                  to build something of my own, something that reflected my
                  interests, abilities, and passion for helping others.
                </p>
              </div>

              {/* Editorial Quote Card */}
              <div className="p-5 sm:p-6 rounded-card bg-surface-subtle/50 border-l-2 border-accent space-y-2">
                <p className="font-serif text-body sm:text-title italic text-text-primary font-normal leading-snug">
                  &ldquo;For me, aesthetics is about much more than appearance. It
                  is about understanding the skin, recognising individual needs,
                  and choosing suitable treatments to achieve beautiful,
                  natural-looking results.&rdquo;
                </p>
                <p className="text-caption font-sans text-text-muted">
                  — Channa 🤍
                </p>
              </div>
            </section>

            {/* Chapter 2 */}
            <section
              aria-labelledby="chapter-2"
              className="space-y-4 scroll-mt-28"
            >
              <div className="space-y-1">
                <span className="text-accent font-serif italic text-caption sm:text-body">
                  Chapter 02
                </span>
                <h2
                  id="chapter-2"
                  className="font-serif text-headline font-medium text-text-primary tracking-tight"
                >
                  Harley Street Academy &amp; Professional Qualifications
                </h2>
              </div>
              <div className="space-y-4 text-body font-sans text-text-muted font-light leading-relaxed">
                <p>
                  That feeling encouraged me to explore the world of aesthetics
                  more deeply. I began researching different treatments and
                  learning about the science behind skin health, collagen
                  stimulation, dermal fillers, and skin boosters. I became
                  fascinated by how these treatments could support skin
                  quality, improve hydration, and enhance natural features. The
                  more I learned, the more certain I became that aesthetics was
                  the path I wanted to follow.
                </p>
                <p>
                  Determined to turn my passion into a profession, I went on to
                  train at Harley Street Academy, where I gained qualifications
                  and certifications in the treatments I offer today. Investing
                  in my education was an important step towards building the
                  business I had always dreamed of. I wanted to develop the
                  knowledge, practical skills, and confidence needed to provide
                  treatments with care, precision, and professionalism.
                </p>
              </div>

              {/* Clinical Competencies Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-4 rounded-control bg-surface-elevated border border-border-subtle shadow-subtle space-y-1">
                  <p className="font-serif text-body font-medium text-text-primary">
                    Skin Health &amp; Collagen Stimulation
                  </p>
                  <p className="text-caption font-sans text-text-muted font-light">
                    Specialising in skin boosters, dermal fillers, and
                    treatments that support hydration and natural tissue
                    quality.
                  </p>
                </div>
                <div className="p-4 rounded-control bg-surface-elevated border border-border-subtle shadow-subtle space-y-1">
                  <p className="font-serif text-body font-medium text-text-primary">
                    Harley Street Academy Certified
                  </p>
                  <p className="text-caption font-sans text-text-muted font-light">
                    Certified qualifications and rigorous training to deliver
                    treatments with care, precision, and high clinical standards.
                  </p>
                </div>
              </div>
            </section>

            {/* Chapter 3 */}
            <section
              aria-labelledby="chapter-3"
              className="space-y-4 scroll-mt-28"
            >
              <div className="space-y-1">
                <span className="text-accent font-serif italic text-caption sm:text-body">
                  Chapter 03
                </span>
                <h2
                  id="chapter-3"
                  className="font-serif text-headline font-medium text-text-primary tracking-tight"
                >
                  Building Channa Aesthetics Beauty in Glasgow, London &amp; Beyond
                </h2>
              </div>
              <div className="space-y-4 text-body font-sans text-text-muted font-light leading-relaxed">
                <p>
                  Over the years, I have gained valuable experience, continued to
                  learn, and developed a deeper understanding of my work.
                  Through my dedication, commitment, and the relationships I
                  have built with my clients, Channa Aesthetics Beauty began to
                  grow, and my name gradually became recognised beyond my local
                  area.
                </p>
                <p>
                  I reached a point where clients were travelling from different
                  cities to see me, placing their trust in my work and the
                  results I could achieve. I was also fortunate to receive
                  interest from people living abroad who wanted the opportunity
                  to have treatments carried out by me. This was an incredibly
                  proud moment in my journey and something that reminded me
                  just how far my passion and hard work had taken me.
                </p>
                <p>
                  Knowing that people were willing to travel to see me was
                  truly special. It gave me even greater motivation to continue
                  developing my skills, maintaining high standards, and
                  delivering a professional, personalised experience to every
                  client. Their trust means so much to me, and I never take it
                  for granted. Every client who chooses me is another reminder
                  of why I started this journey and why I continue to love what
                  I do.
                </p>
              </div>

              {/* Pride and Joy Callout */}
              <div className="p-5 sm:p-6 rounded-card bg-surface-elevated border border-border-subtle space-y-2">
                <p className="font-serif text-body sm:text-title text-text-primary font-normal leading-snug">
                  Channa Aesthetics Beauty is my pride and joy. It represents
                  the time, dedication, determination, and love I have invested
                  in turning my passion into something meaningful.
                </p>
              </div>
            </section>

            {/* Chapter 4 */}
            <section
              aria-labelledby="chapter-4"
              className="space-y-4 scroll-mt-28"
            >
              <div className="space-y-1">
                <span className="text-accent font-serif italic text-caption sm:text-body">
                  Chapter 04
                </span>
                <h2
                  id="chapter-4"
                  className="font-serif text-headline font-medium text-text-primary tracking-tight"
                >
                  Our Philosophy: Listening, Care &amp; Natural Results
                </h2>
              </div>
              <div className="space-y-4 text-body font-sans text-text-muted font-light leading-relaxed">
                <p>
                  Building my own business has been a journey of growth,
                  learning, and self-belief, and I am proud of the practitioner
                  and business owner I have become along the way.
                </p>
                <p>
                  One of the most rewarding parts of my work is meeting
                  different people and having the opportunity to make a
                  positive difference to how they feel about themselves. I
                  understand that every client is unique, with their own
                  concerns, goals, and expectations. That is why I believe in
                  taking the time to listen, understand individual needs, and
                  provide a personalised approach. I want every client to feel
                  comfortable, valued, and confident that they are in caring
                  and capable hands.
                </p>
                <p>
                  I take pride in my talent, attention to detail, and genuine
                  enthusiasm for aesthetics. I love what I do, and I believe
                  that passion is reflected in the care I give to my clients
                  and the dedication I bring to my work. Seeing clients happy
                  with their treatments and feeling more confident is one of
                  the greatest rewards of my profession.
                </p>
                <p>
                  Looking back at where my journey began, I feel incredibly
                  grateful that I chose to follow my passion. What started as a
                  childhood interest in skincare has grown into a business that
                  reflects who I am and what I love. I am excited to continue
                  learning, growing, and building Channa Aesthetics Beauty into
                  something I can be proud of for years to come.
                </p>
              </div>

              {/* Core Pillars */}
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 p-3.5 rounded-control bg-surface-canvas border border-border-subtle">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <div className="space-y-0.5 text-caption">
                    <strong className="font-medium text-text-primary">
                      Personalised Approach:
                    </strong>{" "}
                    <span className="text-text-muted font-light">
                      Taking the time to listen, understand individual needs,
                      and tailor every treatment to your unique expectations.
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-control bg-surface-canvas border border-border-subtle">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <div className="space-y-0.5 text-caption">
                    <strong className="font-medium text-text-primary">
                      Natural-Looking Results:
                    </strong>{" "}
                    <span className="text-text-muted font-light">
                      Supporting skin quality, hydration, and collagen
                      stimulation to enhance your natural features.
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-control bg-surface-canvas border border-border-subtle">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <div className="space-y-0.5 text-caption">
                    <strong className="font-medium text-text-primary">
                      Caring &amp; Capable Hands:
                    </strong>{" "}
                    <span className="text-text-muted font-light">
                      Harley Street Academy qualifications, attention to
                      detail, and high standards of care and comfort.
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Warm Sign-Off */}
            <div className="pt-6 sm:pt-8 border-t border-border-subtle space-y-4">
              <p className="font-serif text-title sm:text-headline italic font-normal text-text-primary leading-relaxed">
                &ldquo;This is more than a business to me. It is my passion, my
                purpose, and a reflection of everything I have worked towards.
                I am proud of my journey, proud of my skills, and proud of the
                reputation I have built through dedication, hard work, and a
                genuine love for my profession.&rdquo;
              </p>
              <div className="pt-2 space-y-1">
                <p className="font-serif text-title font-medium text-accent">
                  With love and dedication,
                </p>
                <p className="font-sans text-title font-medium text-text-primary">
                  Channa 🤍
                </p>
                <p className="text-caption font-sans text-text-muted">
                  Founder of Channa Aesthetics Beauty
                </p>
              </div>
            </div>

            {/* 4. Banner CTA: Book Your Consultation */}
            <section
              aria-label="Book Consultation Banner"
              className="mt-12 sm:mt-16 p-8 sm:p-10 rounded-card bg-surface-elevated border border-border-subtle shadow-subtle text-center space-y-5"
            >
              <div className="max-w-xl mx-auto space-y-2">
                <span className="text-accent font-serif italic text-caption sm:text-body">
                  Your Journey to Radiance
                </span>
                <h3 className="font-serif text-headline font-medium text-text-primary tracking-tight">
                  Ready to Experience Personalised Aesthetic Care?
                </h3>
                <p className="text-caption sm:text-body font-sans text-text-muted font-light leading-relaxed">
                  Reserve your consultation at Channa Aesthetic &amp; Beauty
                  in Glasgow (1385 Dumbarton Rd) or London (104 Edgware Rd)
                  and discover a caring, personalised approach to your skin.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={SQUARE_BOOKING_URL}
                  className="w-full sm:w-auto h-12 px-8 bg-accent hover:bg-accent-hover text-text-inverted rounded-control font-medium text-body inline-flex items-center justify-center gap-2 transition focus-ring shadow-subtle active:scale-[0.99]"
                >
                  <span>Book Your Consultation</span>
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </a>
                <a
                  href="tel:07818191715"
                  className="w-full sm:w-auto h-12 px-6 rounded-control border border-border-subtle hover:bg-surface-subtle text-text-primary font-medium text-body inline-flex items-center justify-center gap-2 transition focus-ring"
                >
                  <Phone className="w-4 h-4 text-accent shrink-0" />
                  <span>07818 191715</span>
                </a>
              </div>

              <p className="text-caption font-sans text-text-muted font-light">
                Glasgow: 1385 Dumbarton Rd, G14 9XT • London: 104 Edgware Rd
              </p>
            </section>
          </article>
        </div>
      </main>

      {/* 5. Sticky Bottom Mobile CTA Bar */}
      <div className="fixed bottom-0 inset-x-0 p-3 sm:hidden bg-surface-elevated/95 backdrop-blur-md border-t border-border-subtle z-30 flex items-center justify-between gap-3 shadow-elevated">
        <div className="min-w-0">
          <p className="font-serif text-caption font-medium text-text-primary truncate">
            Channa Aesthetics
          </p>
          <p className="text-caption font-sans text-text-muted truncate">
            Glasgow &amp; London • 07818 191715
          </p>
        </div>
        <a
          href={SQUARE_BOOKING_URL}
          className="h-10 px-4 bg-accent hover:bg-accent-hover text-text-inverted rounded-control font-medium text-caption flex items-center justify-center gap-1.5 transition focus-ring shadow-subtle shrink-0"
        >
          <span>Book Consultation</span>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        </a>
      </div>

      {/* 6. Global Footer */}
      <Footer />
    </div>
  );
}
