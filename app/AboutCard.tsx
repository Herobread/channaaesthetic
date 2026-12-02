"use client";

import channa1 from "@/public/channa1.jpeg";
import channa2 from "@/public/channa2.jpg";
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const images = [
  { src: channa1, alt: "Channa - Founder & Advanced Aesthetics Practitioner" },
  { src: channa2, alt: "Channa - Clinic & Treatments" },
];

interface AboutCardProps {
  className?: string;
  id?: string;
}

export default function AboutCard({
  className = "",
  id = "about",
}: AboutCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      id={id}
      className={`bg-surface-elevated rounded-card overflow-hidden shadow-subtle border border-border-subtle ${className}`}
    >
      {/* Full Portrait Container Carousel */}
      <div className="relative w-full h-125 sm:h-155 bg-surface-dark group">
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === currentIndex
                ? "opacity-100 z-10"
                : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={index === 0}
              quality={90}
              className="object-cover object-top"
            />
          </div>
        ))}

        {/* Cinematic Gradient Vignette */}
        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-transparent z-20 pointer-events-none" />

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          aria-label="Previous Image"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md flex items-center justify-center border border-white/10 transition sm:opacity-0 group-hover:opacity-100 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          aria-label="Next Image"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md flex items-center justify-center border border-white/10 transition sm:opacity-0 group-hover:opacity-100 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Pagination Dots */}
        <div className="absolute top-6 right-6 z-30 flex items-center gap-1.5">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to image ${index + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                index === currentIndex
                  ? "w-6 bg-accent-champagne"
                  : "w-1.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>

        {/* Overlay Details */}
        <div className="absolute bottom-6 inset-x-6 sm:inset-x-8 text-text-inverted space-y-1 z-20 pointer-events-none">
          <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight">
            Channa
          </h2>
          <p className="text-caption sm:text-body text-text-inverted/90 font-light">
            Founder &amp; Harley Street-Trained Aesthetic Specialist
          </p>
        </div>
      </div>

      {/* Content & Bio Section */}
      <div className="p-6 sm:p-9 space-y-6">
        <div className="space-y-3 text-body text-text-muted font-light leading-relaxed">
          <p>
            Harley Street-trained aesthetic specialist Channa is dedicated to
            understanding the skin, collagen stimulation, dermal fillers, and
            skin boosters. With a personalised approach, meticulous attention to
            detail, and genuine care, every treatment is tailored to achieve
            beautiful, natural-looking results.
          </p>
        </div>

        {/* Minimal Credential Pills */}
        <div className="grid sm:grid-cols-2 gap-3 pt-1">
          <div className="flex items-center gap-3 p-3.5 rounded-control bg-surface-canvas border border-border-subtle text-caption font-medium text-text-primary">
            <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
            <span>Harley Street Academy Certified</span>
          </div>
          <div className="flex items-center gap-3 p-3.5 rounded-control bg-surface-canvas border border-border-subtle text-caption font-medium text-text-primary">
            <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
            <span>Glasgow &amp; London Clinics • UK &amp; Global Clients</span>
          </div>
        </div>
      </div>
    </div>
  );
}
