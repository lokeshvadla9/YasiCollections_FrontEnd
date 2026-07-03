"use client";

import React from "react";
import ProductCard from "@/components/common/ProductCard";
import { Product } from "@/types";
import { Button } from "@/components/ui/button";

export default function NewArrivals() {
  const products: Product[] = [
    {
      id: "banarasi-kora-silk",
      name: "Crimson Banarasi Kora Silk Saree",
      price: 24500,
      originalPrice: 29500,
      primaryImage: "/images/hero_saree.jpg",
      secondaryImage: "/images/collection_bridal.jpg",
      category: "Banarasi Silk",
      isNew: true,
      isPureHandloom: true,
      rating: 4.9,
      reviewsCount: 28,
    },
    {
      id: "royal-kanjeevaram-emerald",
      name: "Emerald Kanjeevaram Brocade Saree",
      price: 32000,
      originalPrice: 38000,
      primaryImage: "/images/collection_silk.jpg",
      secondaryImage: "/images/hero_saree.jpg",
      category: "Kanjeevaram Silk",
      isNew: true,
      isPureHandloom: true,
      rating: 5.0,
      reviewsCount: 14,
    },
    {
      id: "contemporary-peach-organza",
      name: "Peach Hand-painted Floral Saree",
      price: 14800,
      originalPrice: 18500,
      primaryImage: "/images/collection_organza.jpg",
      secondaryImage: "/images/collection_silk.jpg",
      category: "Contemporary Organza",
      isNew: true,
      isPureHandloom: false,
      rating: 4.8,
      reviewsCount: 19,
    },
    {
      id: "bridal-scarlet-lehenga",
      name: "Scarlet Hand-embroidered Bridal Lehenga",
      price: 85000,
      originalPrice: 98000,
      primaryImage: "/images/collection_bridal.jpg",
      secondaryImage: "/images/hero_saree.jpg",
      category: "Bridal Lehenga",
      isNew: true,
      isPureHandloom: true,
      rating: 4.9,
      reviewsCount: 32,
    },
  ];

  return (
    <section id="new-arrivals" className="py-24 bg-brand-cream/40 dark:bg-brand-dark/20 font-sans border-b border-brand-maroon/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <span className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-brand-maroon dark:text-brand-gold font-semibold block">
              The Finest Weaves
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium tracking-wide text-brand-charcoal dark:text-brand-cream">
              The New Arrivals
            </h2>
            <div className="w-12 h-[1px] bg-brand-gold mt-4" />
          </div>
          <p className="text-xs md:text-sm text-brand-charcoal/60 dark:text-brand-cream/60 tracking-wider font-light max-w-md">
            Freshly added handlooms direct from our master weavers' looms, curated for the upcoming festive and wedding season.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-16 text-center">
          <Button variant="outline" size="md">
            View All Ensembles
          </Button>
        </div>
      </div>
    </section>
  );
}
