"use client";

import React, { useState, useEffect } from "react";
import { Compass, MessageCircle, Menu, X, Sparkles, Calendar } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import { BRAND_CONFIG, generateWhatsAppLink } from "@/data/tripsData";

interface NavbarProps {
  onOpenCalendar: () => void;
}

export default function Navbar({ onOpenCalendar }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const generalWhatsAppUrl = generateWhatsAppLink({
    userNote: "Hi! I'm checking out your group trips and would love more details!"
  });

  return (
    <>
      {/* Top micro announcement bar */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-600 text-slate-950 text-xs font-semibold py-1.5 px-4 text-center tracking-wide flex items-center justify-center gap-2 shadow-sm">
        <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "4s" }} />
        <span>⚡ <strong>Upcoming Batches Live!</strong> Reserve seat with ₹2,000 token advance.</span>
        <span className="hidden md:inline bg-slate-950 text-amber-400 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ml-1">Small Groups (12-16 max)</span>
      </div>

      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-slate-950/95 backdrop-blur-md border-b border-slate-800/90 shadow-xl shadow-black/50 py-3"
            : "bg-slate-950/80 backdrop-blur-sm border-b border-slate-800/50 py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform shrink-0">
              <Compass className="w-5 h-5 text-slate-950 stroke-[2.3]" />
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-black tracking-tight text-white font-['Outfit'] whitespace-nowrap group-hover:text-amber-400 transition-colors">
                {BRAND_CONFIG.name}
              </span>
              <span className="text-[10px] text-slate-400 font-medium tracking-wide hidden xl:block whitespace-nowrap">
                {BRAND_CONFIG.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links (Clean, Short, No wrapping) */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-[13px] font-medium text-slate-300">
            <a href="#trips" className="hover:text-amber-400 transition-colors whitespace-nowrap">
              Trips
            </a>
            <a href="#itinerary-sample" className="hover:text-amber-400 transition-colors whitespace-nowrap">
              Itinerary
            </a>
            <a href="#inclusions" className="hover:text-amber-400 transition-colors whitespace-nowrap">
              Inclusions
            </a>
            <a href="#captains" className="hover:text-amber-400 transition-colors whitespace-nowrap">
              Captains & Safety
            </a>
            <a href="#reviews" className="hover:text-amber-400 transition-colors whitespace-nowrap">
              Reviews
            </a>
            <a href="#faq" className="hover:text-amber-400 transition-colors whitespace-nowrap">
              FAQs
            </a>
          </nav>

          {/* Action CTAs (Uncluttered, Balanced) */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            {/* Instagram Demo Pill */}
            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pink-500/10 hover:bg-pink-500/20 text-xs font-semibold text-pink-300 border border-pink-500/30 hover:border-pink-500/50 transition-all whitespace-nowrap"
              title="Follow on Instagram"
            >
              <InstagramIcon className="w-3.5 h-3.5 text-pink-400" />
              <span>{BRAND_CONFIG.instagramHandle}</span>
            </a>

            {/* Direct WhatsApp CTA Button */}
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 text-xs font-bold shadow-md shadow-emerald-500/20 hover:scale-102 active:scale-98 transition-all whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950" />
              <span>Chat with Captain</span>
            </a>
          </div>

          {/* Mobile Actions: WhatsApp Icon + Menu Toggle */}
          <div className="flex items-center gap-2 sm:hidden">
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-bold shadow-sm"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-slate-950" />
              <span>Chat</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white border border-slate-700"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-5 py-4 space-y-3 animate-in fade-in slide-in-from-top-3 duration-200">
            <nav className="flex flex-col space-y-2 text-sm font-medium text-slate-200">
              <a
                href="#trips"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-amber-400 border-b border-slate-800/60 flex items-center justify-between"
              >
                <span>🏔️ Featured Trips</span>
                <span className="text-xs text-amber-400 font-bold bg-amber-400/10 px-2 py-0.5 rounded">Active</span>
              </a>
              <a
                href="#itinerary-sample"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-amber-400 border-b border-slate-800/60"
              >
                🗺️ Day-by-Day Itinerary
              </a>
              <a
                href="#inclusions"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-amber-400 border-b border-slate-800/60"
              >
                🎒 Inclusions & Exclusions
              </a>
              <a
                href="#captains"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-amber-400 border-b border-slate-800/60"
              >
                🛡️ Captains & Safety
              </a>
              <a
                href="#reviews"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-amber-400 border-b border-slate-800/60"
              >
                ⭐ Community Wall
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-amber-400"
              >
                ❓ FAQs
              </a>
            </nav>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCalendar();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-800 text-slate-200 font-semibold text-xs border border-slate-700"
              >
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>View Annual Trip Calendar</span>
              </button>

              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-pink-600/20 text-pink-300 font-semibold text-xs border border-pink-500/40"
              >
                <InstagramIcon className="w-4 h-4 text-pink-400" />
                <span>Follow {BRAND_CONFIG.instagramHandle}</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
