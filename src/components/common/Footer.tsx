"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "loading">("idle");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1200);
  };

  const footerLinks = [
    {
      title: "Our Collections",
      links: [
        { name: "Royal Banarasi Sarees", href: "#banarasi" },
        { name: "Kanjeevaram Silk", href: "#kanjeevaram" },
        { name: "Bridal Lehengas", href: "#lehengas" },
        { name: "Contemporary Organza", href: "#organza" },
        { name: "Hand-Embroidered Kurtis", href: "#kurtis" },
      ],
    },
    {
      title: "The Heritage",
      links: [
        { name: "Our Weaver Story", href: "#story" },
        { name: "Artisanal Craftsmanship", href: "#crafts" },
        { name: "Purity Guarantee", href: "#guarantee" },
        { name: "Sustainability & Handloom", href: "#sustainability" },
      ],
    },
    {
      title: "Boutique Services",
      links: [
        { name: "Saree Custom Draping Assistance", href: "#draping" },
        { name: "Bespoke Bridal Consultations", href: "#bridal" },
        { name: "Worldwide Secure Shipping", href: "#shipping" },
        { name: "Saree Care Instructions", href: "#care" },
      ],
    },
  ];

  return (
    <footer className="bg-brand-dark text-brand-cream/80 font-sans border-t border-brand-gold/15">
      {/* Top Section - Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-brand-cream/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-3">
            <h3 className="font-serif text-2xl md:text-3xl text-brand-gold tracking-wide">
              Subscribe for Festive Drops
            </h3>
            <p className="text-xs md:text-sm text-brand-cream/60 tracking-wider leading-relaxed max-w-lg">
              Receive exclusive invitations to collection pre-launches, private boutique viewings, and artisanal stories directly from our weavers.
            </p>
          </div>
          <div className="lg:col-span-6">
            <form onSubmit={handleSubscribe} className="relative flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-brand-dark/50 border border-brand-gold/30 px-5 py-4 text-sm text-brand-cream placeholder-brand-cream/40 focus:outline-none focus:border-brand-gold transition-colors tracking-wide rounded-none"
                  required
                />
                <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold/50" />
              </div>
              <Button
                type="submit"
                variant="gold"
                size="md"
                disabled={status === "loading" || status === "success"}
                className="w-full sm:w-auto h-auto min-w-[160px]"
              >
                {status === "loading" ? "Subscribing..." : status === "success" ? "Subscribed!" : "Subscribe"}
              </Button>
            </form>
            {status === "success" && (
              <p className="mt-3 text-xs text-brand-gold tracking-widest uppercase">
                Welcome to Yasi Collections. Your private access code has been sent.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Middle Section - Directory Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-3 space-y-5">
            <div className="flex flex-col">
              <span className="font-serif text-3xl font-bold tracking-wider text-brand-gold">
                YASI
              </span>
              <span className="font-sans text-[10px] tracking-[0.4em] font-light text-brand-cream/60 uppercase">
                Collections
              </span>
            </div>
            <p className="text-xs text-brand-cream/50 tracking-wide leading-relaxed">
              Curating traditional handloom sarees, bespoke bridal wear, and designer ensembles directly from India's most skilled master craftsmen.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <Link href="#" className="text-brand-cream/50 hover:text-brand-gold transition-colors" aria-label="Instagram">
                <svg className="w-5 h-5 stroke-[1.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </Link>
              <Link href="#" className="text-brand-cream/50 hover:text-brand-gold transition-colors" aria-label="Facebook">
                <svg className="w-5 h-5 stroke-[1.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </Link>
              <Link href="#" className="text-brand-cream/50 hover:text-brand-gold transition-colors" aria-label="Phone Call">
                <Phone className="w-5 h-5 stroke-[1.5]" />
              </Link>
            </div>
          </div>

          {/* Map Links */}
          {footerLinks.map((section, idx) => (
            <div key={idx} className="lg:col-span-3 space-y-4">
              <h4 className="font-serif text-sm tracking-widest uppercase font-semibold text-brand-gold">
                {section.title}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-xs tracking-wider text-brand-cream/50 hover:text-brand-gold transition-all duration-300 block hover:translate-x-1"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Section - Copyright */}
      <div className="bg-brand-dark border-t border-brand-cream/5 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between text-[11px] tracking-widest uppercase text-brand-cream/40">
          <p>© {new Date().getFullYear()} Yasi Collections. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#privacy" className="hover:text-brand-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="#terms" className="hover:text-brand-gold transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
