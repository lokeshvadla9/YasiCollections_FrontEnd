"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Collection } from "@/types";

export default function CollectionsGrid() {
  const collections: Collection[] = [
    {
      id: "royal-silks",
      title: "Royal Silks",
      description: "Lustrous heritage weaves in Banarasi and Kanjeevaram silken threads.",
      image: "/images/collection_silk.jpg",
      link: "#silk-sarees",
      spanClass: "md:col-span-2 h-[450px] md:h-[550px]",
    },
    {
      id: "bridal-wear",
      title: "Regal Bridal Wear",
      description: "Extravagant heavy-embroidered lehengas and sarees for the modern bride.",
      image: "/images/collection_bridal.jpg",
      link: "#bridal",
      spanClass: "md:col-span-1 h-[450px] md:h-[550px]",
    },
    {
      id: "organza",
      title: "Contemporary Organzas",
      description: "Airy, lightweight organzas featuring hand-painted floral motifs and gold borders.",
      image: "/images/collection_organza.jpg",
      link: "#organza-sarees",
      spanClass: "md:col-span-3 h-[300px] md:h-[350px]",
    },
  ];

  return (
    <section id="collections" className="py-24 bg-brand-cream dark:bg-brand-dark/30 font-sans border-b border-brand-maroon/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-brand-maroon dark:text-brand-gold font-semibold">
            Artisanal Curations
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium tracking-wide text-brand-charcoal dark:text-brand-cream">
            Curated Collections
          </h2>
          <div className="w-12 h-[1px] bg-brand-gold mx-auto mt-4" />
          <p className="text-xs md:text-sm text-brand-charcoal/60 dark:text-brand-cream/60 tracking-wider font-light pt-2">
            Handpicked heirloom ensembles representing the peak of craftsmanship from traditional weaving clusters.
          </p>
        </div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {collections.map((col) => (
            <Link href={col.link} key={col.id} className={`${col.spanClass} group relative overflow-hidden block`}>
              {/* Fine gold border overlay on hover */}
              <div className="absolute inset-3 border border-brand-gold/0 group-hover:border-brand-gold/30 transition-all duration-500 z-20 pointer-events-none" />

              {/* Background Image */}
              <div className="absolute inset-0 w-full h-full">
                <Image
                  src={col.image}
                  alt={col.title}
                  fill
                  sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Darkening Scrim Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/35 to-transparent group-hover:via-brand-dark/45 transition-all duration-500 z-10" />

              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 z-10">
                <div className="space-y-2 md:space-y-3 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                  <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-medium text-brand-cream tracking-wide">
                    {col.title}
                  </h3>
                  <p className="text-xs text-brand-cream/70 font-light leading-relaxed max-w-md tracking-wider">
                    {col.description}
                  </p>
                  <div className="pt-2 flex items-center gap-2 text-brand-gold text-xs uppercase tracking-widest font-semibold font-sans hover:text-brand-gold-light transition-colors">
                    <span>Explore Collection</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
