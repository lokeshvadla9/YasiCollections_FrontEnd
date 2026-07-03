"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const handleScrollToCollections = () => {
    const el = document.getElementById("collections");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative h-[90vh] md:h-screen w-full flex items-center justify-center overflow-hidden bg-brand-dark">
      {/* Background Image with Ken Burns effect */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1.0, opacity: 0.7 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0 w-full h-full"
      >
        <Image
          src="/images/hero_saree.jpg"
          alt="Premium luxury Indian saree drape showcase"
          fill
          priority
          className="object-cover object-[center_35%] pointer-events-none"
        />
      </motion.div>

      {/* Elegant Scrim Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-dark/50 to-transparent md:from-brand-dark/95" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 via-transparent to-brand-dark/35" />

      {/* Fine Border Details (Luxury Aesthetic) */}
      <div className="absolute inset-4 md:inset-8 border border-brand-gold/15 pointer-events-none z-10" />

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full z-20 pt-20">
        <div className="max-w-2xl flex flex-col items-start text-left">
          {/* Tagline */}
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-brand-gold font-semibold font-sans mb-4 inline-block"
          >
            Handloom Heritage & Bridal Luxury
          </motion.span>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1.0 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] text-brand-cream tracking-wide mb-6"
          >
            Drape Yourself in <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-brand-gold-light to-brand-gold">
              Pure Heritage
            </span>
          </motion.h1>

          {/* Paragraph description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 1.0 }}
            className="font-sans text-xs md:text-sm text-brand-cream/70 leading-relaxed tracking-wider font-light mb-10 max-w-lg"
          >
            Curating rare Banarasi weaves, royal Kanjeevarams, and hand-painted organzas. Crafted by generational Indian weavers who stitch centuries of tradition into gold-embroidered silk thread.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 1.0 }}
            className="flex flex-wrap gap-4"
          >
            <Button variant="gold" size="lg" onClick={handleScrollToCollections}>
              Explore Collections
            </Button>
            <Button
              variant="outline-gold"
              size="lg"
              onClick={() => {
                const el = document.getElementById("story");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Our Heritage
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Floating scroll down indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        onClick={handleScrollToCollections}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 group z-20 cursor-pointer"
        aria-label="Scroll Down"
      >
        <span className="text-[9px] tracking-[0.3em] font-sans text-brand-cream/50 uppercase group-hover:text-brand-gold transition-colors duration-300">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="text-brand-cream/50 group-hover:text-brand-gold transition-colors duration-300"
        >
          <ArrowDown className="w-4 h-4 stroke-[1.5]" />
        </motion.div>
      </motion.button>
    </section>
  );
}
