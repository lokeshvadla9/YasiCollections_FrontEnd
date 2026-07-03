"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Star, Heart } from "lucide-react";
import { Product } from "@/types";
import { cn } from "@/utils/cn";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group relative flex flex-col bg-brand-cream/10 dark:bg-brand-dark/20 border border-transparent hover:border-brand-gold/15 p-2 transition-all duration-500 font-sans">
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-brand-dark/5 dark:bg-brand-cream/5">
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 pointer-events-none">
          {product.isNew && (
            <span className="bg-brand-gold text-brand-dark text-[9px] uppercase tracking-widest font-semibold px-2.5 py-1">
              New Arrival
            </span>
          )}
          {product.isPureHandloom && (
            <span className="bg-brand-maroon text-brand-cream text-[9px] uppercase tracking-widest font-semibold px-2.5 py-1">
              Pure Handloom
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            setIsWishlisted(!isWishlisted);
          }}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-brand-cream/90 dark:bg-brand-dark/90 hover:bg-brand-maroon hover:text-brand-cream dark:hover:bg-brand-gold dark:hover:text-brand-dark text-brand-charcoal dark:text-brand-cream flex items-center justify-center shadow-md transition-all duration-300 cursor-pointer"
          aria-label="Add to Wishlist"
        >
          <Heart
            className={cn("w-4 h-4 transition-colors duration-300", isWishlisted && "fill-brand-maroon stroke-brand-maroon dark:fill-brand-gold dark:stroke-brand-gold")}
          />
        </button>

        {/* Dual Images */}
        <div className="relative w-full h-full">
          <Image
            src={product.primaryImage}
            alt={product.name}
            fill
            sizes="(max-w-768px) 100vw, (max-w-1200px) 33vw, 25vw"
            priority={product.isNew}
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {product.secondaryImage && (
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out">
              <Image
                src={product.secondaryImage}
                alt={`${product.name} alternate view`}
                fill
                sizes="(max-w-768px) 100vw, (max-w-1200px) 33vw, 25vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          )}
        </div>

        {/* Quick Add Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out bg-gradient-to-t from-brand-dark/80 to-transparent flex justify-center z-10">
          <button
            onClick={handleAddToCart}
            className={cn(
              "w-full py-3 text-xs uppercase tracking-widest font-semibold font-sans flex items-center justify-center gap-2 transition-all duration-300 border cursor-pointer",
              isAdded
                ? "bg-brand-gold text-brand-dark border-brand-gold"
                : "bg-brand-cream text-brand-dark border-brand-cream hover:bg-brand-maroon hover:text-brand-cream hover:border-brand-maroon"
            )}
          >
            {isAdded ? (
              "Added to Bag"
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                Quick Add
              </>
            )}
          </button>
        </div>
      </div>

      {/* Details Content */}
      <div className="pt-4 pb-2 flex flex-col flex-1">
        <span className="text-[10px] uppercase tracking-widest text-brand-gold-dark font-medium mb-1">
          {product.category}
        </span>
        <h4 className="font-serif text-base text-brand-charcoal dark:text-brand-cream/90 group-hover:text-brand-maroon dark:group-hover:text-brand-gold transition-colors duration-300 font-medium mb-1.5 leading-snug line-clamp-1">
          {product.name}
        </h4>

        {/* Star Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={cn(
                "w-3.5 h-3.5",
                i < Math.floor(product.rating)
                  ? "fill-brand-gold stroke-brand-gold"
                  : "stroke-brand-charcoal/30 dark:stroke-brand-cream/30"
              )}
            />
          ))}
          <span className="text-[10px] text-brand-charcoal/50 dark:text-brand-cream/50 font-medium ml-1">
            ({product.reviewsCount})
          </span>
        </div>

        {/* Pricing Layout */}
        <div className="mt-auto flex items-baseline gap-2.5">
          <span className="text-sm font-semibold tracking-wide text-brand-maroon dark:text-brand-gold">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {product.originalPrice && (
            <>
              <span className="text-xs text-brand-charcoal/40 dark:text-brand-cream/40 line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
              <span className="text-[10px] font-semibold tracking-wider text-green-600 dark:text-green-500 uppercase ml-auto">
                {discount}% Off
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
