"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, Heart, Menu, X, ChevronDown, UserRound } from "lucide-react";
import { cn } from "@/utils/cn";
import AuthDialog from "@/components/common/AuthDialog";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Sarees", href: "#sarees", items: ["Royal Banarasi", "Kanjeevaram Silk", "Contemporary Organzas", "Handloom Cotton"] },
    { name: "Lehengas", href: "#lehengas", items: ["Bridal Velvet", "Silk Gheras", "Pastel Georgette", "Festive Banarasi"] },
    { name: "Kurtis", href: "#kurtis", items: ["Anarkali Suits", "A-Line Tunics", "Hand-embroidered Chikan", "Casual Linens"] },
    { name: "New Arrivals", href: "#new-arrivals" },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 w-full z-50 transition-all duration-500 font-sans",
          scrolled
            ? "bg-brand-cream/80 dark:bg-brand-dark/80 backdrop-blur-md shadow-md border-b border-brand-maroon/10 py-3"
            : "bg-transparent py-5 border-b border-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <span className="font-serif text-2xl md:text-3xl font-semibold tracking-wider text-brand-maroon dark:text-brand-gold transition-colors duration-300">
                YASI
              </span>
              <span className="font-sans text-[10px] tracking-[0.3em] font-light text-brand-charcoal dark:text-brand-cream/80 uppercase mt-1">
                Collections
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => setActiveCategory(link.name)}
                  onMouseLeave={() => setActiveCategory(null)}
                >
                  <Link
                    href={link.href}
                    className="flex items-center gap-1 font-sans text-xs tracking-widest uppercase font-medium text-brand-charcoal dark:text-brand-cream hover:text-brand-maroon dark:hover:text-brand-gold transition-colors duration-300 py-2"
                  >
                    {link.name}
                    {link.items && <ChevronDown className="w-3.5 h-3.5 opacity-60" />}
                  </Link>

                  {/* Dropdown Menu */}
                  {link.items && activeCategory === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 mt-1 w-56 bg-brand-cream dark:bg-brand-dark border border-brand-gold/20 shadow-xl py-3 rounded-none"
                    >
                      {link.items.map((subItem) => (
                        <Link
                          key={subItem}
                          href={`${link.href}/${subItem.toLowerCase().replace(/\s+/g, "-")}`}
                          className="block px-6 py-2.5 text-xs tracking-wider text-brand-charcoal dark:text-brand-cream/80 hover:bg-brand-maroon/5 dark:hover:bg-brand-gold/10 hover:text-brand-maroon dark:hover:text-brand-gold transition-all duration-200"
                        >
                          {subItem}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}
            </nav>

            {/* Search, User, Wishlist, Cart, Mobile Menu Icons */}
            <div className="flex items-center space-x-5">
              <button
                onClick={() => setSearchOpen(true)}
                className="text-brand-charcoal dark:text-brand-cream hover:text-brand-maroon dark:hover:text-brand-gold transition-colors cursor-pointer"
                aria-label="Search Catalog"
              >
                <Search className="w-5 h-5 stroke-[1.5]" />
              </button>

              <button
                onClick={() => setAuthDialogOpen(true)}
                className="text-brand-charcoal dark:text-brand-cream hover:text-brand-maroon dark:hover:text-brand-gold transition-colors cursor-pointer"
                aria-label="Sign In"
              >
                <UserRound className="w-5 h-5 stroke-[1.5]" />
              </button>

              <Link
                href="#wishlist"
                className="relative text-brand-charcoal dark:text-brand-cream hover:text-brand-maroon dark:hover:text-brand-gold transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5 stroke-[1.5]" />
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-brand-maroon dark:bg-brand-gold text-brand-cream dark:text-brand-dark rounded-full flex items-center justify-center text-[9px] font-semibold">
                  2
                </span>
              </Link>

              <Link
                href="#cart"
                className="relative text-brand-charcoal dark:text-brand-cream hover:text-brand-maroon dark:hover:text-brand-gold transition-colors"
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-brand-maroon dark:bg-brand-gold text-brand-cream dark:text-brand-dark rounded-full flex items-center justify-center text-[9px] font-semibold">
                  1
                </span>
              </Link>

              <button
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden text-brand-charcoal dark:text-brand-cream hover:text-brand-maroon dark:hover:text-brand-gold transition-colors cursor-pointer"
                aria-label="Open Navigation Menu"
              >
                <Menu className="w-6 h-6 stroke-[1.5]" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Global Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-dark/95 backdrop-blur-sm flex flex-col justify-start pt-32 px-4"
          >
            <button
              onClick={() => setSearchOpen(false)}
              className="absolute top-8 right-8 text-brand-cream hover:text-brand-gold transition-colors cursor-pointer"
            >
              <X className="w-8 h-8 stroke-[1.5]" />
            </button>
            <div className="max-w-2xl mx-auto w-full">
              <input
                type="text"
                placeholder="Search premium collections..."
                autoFocus
                className="w-full bg-transparent border-b border-brand-gold/30 py-4 text-brand-cream text-lg md:text-2xl font-light placeholder-brand-cream/40 focus:outline-none focus:border-brand-gold transition-colors"
              />
              <p className="mt-4 text-xs uppercase tracking-widest text-brand-gold/60 font-light">
                Try: Kanjeevaram, Organza, Banarasi Sarees
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed top-0 right-0 h-full w-80 bg-brand-cream dark:bg-brand-dark z-50 shadow-2xl border-l border-brand-gold/10 p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between border-b border-brand-maroon/10 pb-5 mb-8">
                <span className="font-serif text-xl font-semibold tracking-wider text-brand-maroon dark:text-brand-gold">
                  YASI COLLECTIONS
                </span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-brand-charcoal dark:text-brand-cream hover:text-brand-maroon dark:hover:text-brand-gold transition-colors cursor-pointer"
                >
                  <X className="w-6 h-6 stroke-[1.5]" />
                </button>
              </div>

              <nav className="flex flex-col space-y-6">
                {navLinks.map((link) => (
                  <div key={link.name} className="flex flex-col">
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="font-sans text-sm tracking-widest uppercase font-medium text-brand-charcoal dark:text-brand-cream hover:text-brand-maroon dark:hover:text-brand-gold transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                    {link.items && (
                      <div className="pl-4 mt-2 space-y-2.5 border-l border-brand-gold/20">
                        {link.items.map((subItem) => (
                          <Link
                            key={subItem}
                            href={`${link.href}/${subItem.toLowerCase().replace(/\s+/g, "-")}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block font-sans text-xs tracking-wider text-brand-charcoal/70 dark:text-brand-cream/60 hover:text-brand-maroon dark:hover:text-brand-gold"
                          >
                            {subItem}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            </div>

            <div className="border-t border-brand-maroon/10 pt-6">
              <p className="text-[10px] tracking-widest uppercase text-brand-charcoal/50 dark:text-brand-cream/40 mb-2">
                Need Assistance?
              </p>
              <p className="text-xs font-medium text-brand-maroon dark:text-brand-gold tracking-wider">
                support@yasicollections.com
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Auth Dialog */}
      <AuthDialog open={authDialogOpen} onOpenChange={setAuthDialogOpen} />
    </>
  );
}
