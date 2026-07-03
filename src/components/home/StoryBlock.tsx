"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function StoryBlock() {
  const pillars = [
    { title: "Pure Handloom", desc: "Every thread is woven by hand on traditional wooden looms." },
    { title: "Artisan Sourcing", desc: "Procured directly from weaver clusters, ensuring fair compensation." },
    { title: "Pure Silk & Zari", desc: "Authentic mulberry silk paired with premium metallic threads." },
  ];

  return (
    <section id="story" className="py-24 bg-brand-cream dark:bg-brand-dark/10 font-sans border-b border-brand-maroon/5 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-brand-maroon/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <div className="lg:col-span-6 relative">
            {/* Double decorative gold frames */}
            <div className="absolute -inset-3 border border-brand-gold/25 pointer-events-none translate-x-3 translate-y-3 z-0" />
            <div className="absolute -inset-3 border border-brand-gold/10 pointer-events-none -translate-x-1 -translate-y-1 z-0" />

            <div className="relative aspect-[4/3] w-full overflow-hidden shadow-2xl z-10">
              <Image
                src="/images/craftsmanship.jpg"
                alt="Hands of an artisan weaving Banarasi saree gold zari threads"
                fill
                sizes="(max-w-1024px) 100vw, 50vw"
                className="object-cover object-center filter sepia-[15%] hover:scale-102 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Text Column */}
          <div className="lg:col-span-6 space-y-6 lg:pl-6 z-10">
            <span className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-brand-maroon dark:text-brand-gold font-semibold block">
              Preserving a Legacy
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium tracking-wide text-brand-charcoal dark:text-brand-cream leading-tight">
              The Loom of <br />
              <span className="italic font-normal">Generations</span>
            </h2>
            <div className="w-12 h-[1px] bg-brand-gold" />

            <div className="space-y-4 text-xs md:text-sm text-brand-charcoal/70 dark:text-brand-cream/75 leading-relaxed tracking-wider font-light">
              <p>
                Every saree in Yasi Collections tells a story of patience, skill, and heritage. Woven by hand on traditional wooden looms, our fabrics are born from the collaborative effort of generations of master weavers in Banaras and Kanchipuram.
              </p>
              <p>
                By procuring directly from artisanal clusters, we bypass intermediaries, ensuring fair compensation for the weavers and authentic, certified handloom quality for you. Our fabrics are crafted to feel like wearable art that you can pass down through generations.
              </p>
            </div>

            {/* Key Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-brand-maroon/10">
              {pillars.map((pillar, idx) => (
                <div key={idx} className="space-y-1.5">
                  <h4 className="font-serif text-xs font-semibold text-brand-maroon dark:text-brand-gold uppercase tracking-wider">
                    {pillar.title}
                  </h4>
                  <p className="text-[11px] text-brand-charcoal/60 dark:text-brand-cream/60 leading-normal tracking-wide">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Button variant="text" size="sm">
                Learn Our Weaving Story
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
