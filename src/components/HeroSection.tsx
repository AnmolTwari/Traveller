"use client";

import React from "react";
import { ArrowRight, Calendar, CheckCircle2, Flame, MapPin, ShieldCheck, Sparkles, Star, Users } from "lucide-react";
import { BRAND_CONFIG } from "@/data/tripsData";

interface HeroSectionProps {
  onOpenCalendar: () => void;
  onExploreTrips: () => void;
}

export default function HeroSection({ onOpenCalendar, onExploreTrips }: HeroSectionProps) {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-10 pb-16 overflow-hidden bg-[#090d16]">
      {/* Cinematic Background with layered radial gradients & image */}
      <div className="absolute inset-0 z-0">
        {/* Background Image with dark overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 scale-105 transform duration-1000 ease-out"
          style={{
            backgroundImage: `url('/hero-banner.jpg')`,
          }}
        />
        {/* Deep ambient gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#090d16]/70 via-[#090d16]/85 to-[#090d16]" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[350px] sm:h-[500px] bg-amber-500/15 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-orange-600/10 blur-[100px] rounded-full pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Top Tag / Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-semibold mb-6 shadow-lg shadow-amber-500/10 backdrop-blur-md animate-float">
          <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
          <span>India's Most Loved Solo & Group Travel Tribe</span>
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
        </div>

        {/* Punchy Main Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white font-['Outfit'] leading-[1.1] sm:leading-[1.12] max-w-4xl">
          Stop Scrolling. <br />
          <span className="text-gradient-amber">Start Tripping.</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-5 sm:mt-6 text-base sm:text-xl text-slate-300 max-w-2xl font-normal leading-relaxed">
          Curated, safe, small-group departures (12-16 trippers) designed for solo travelers, backpackers, and friends across Spiti Valley, Meghalaya, Goa & Kashmir.
        </p>

        {/* Quick CTA Buttons */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 w-full max-w-md sm:max-w-none">
          <button
            onClick={onExploreTrips}
            className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 text-slate-950 font-extrabold text-base shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
          >
            <span>Explore Upcoming Trips</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform stroke-[2.5]" />
          </button>

          <button
            onClick={onOpenCalendar}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-slate-900/90 hover:bg-slate-800/90 text-slate-200 hover:text-white font-semibold text-base border border-slate-700/80 hover:border-amber-500/40 backdrop-blur-md transition-all cursor-pointer"
          >
            <Calendar className="w-5 h-5 text-amber-400" />
            <span>Download Trip Calendar</span>
          </button>
        </div>

        {/* Instant Advance Token Assurance Badge */}
        <div className="mt-5 text-xs sm:text-sm text-slate-400 font-medium flex items-center justify-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Lock your seat with just <strong className="text-amber-300 font-bold">{BRAND_CONFIG.advanceAmount}</strong> advance token. Rest payable 7 days before departure.</span>
        </div>

        {/* 3 Core Trust Badges */}
        <div className="mt-12 sm:mt-14 w-full grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-4xl">
          {/* Badge 1: 1,000+ Happy Trippers */}
          <div className="glass-panel p-4 rounded-2xl flex items-center sm:flex-col sm:justify-center gap-3.5 sm:gap-2 text-left sm:text-center border-slate-800/80 hover:border-amber-500/30 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
              <Users className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <div className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                🎒 1,000+ Happy Trippers
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                85+ Successful Expeditions
              </p>
            </div>
          </div>

          {/* Badge 2: 4.9★ Community Rating */}
          <div className="glass-panel p-4 rounded-2xl flex items-center sm:flex-col sm:justify-center gap-3.5 sm:gap-2 text-left sm:text-center border-slate-800/80 hover:border-amber-500/30 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
              <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
            </div>
            <div>
              <div className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                ⭐ 4.9★ Community Rating
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                500+ Verified Tripper Reviews
              </p>
            </div>
          </div>

          {/* Badge 3: 100% Verified Stays & Certified Leaders */}
          <div className="glass-panel p-4 rounded-2xl flex items-center sm:flex-col sm:justify-center gap-3.5 sm:gap-2 text-left sm:text-center border-slate-800/80 hover:border-emerald-500/30 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <div className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                🔒 100% Verified & Safe
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Certified First-Aid Trek Captains
              </p>
            </div>
          </div>
        </div>

        {/* Live Ticker Bar for Social Proof */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-400 bg-slate-900/60 border border-slate-800/60 px-5 py-2.5 rounded-full backdrop-blur-sm">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            70% Solo Trippers Join Each Batch
          </span>
          <span className="hidden sm:inline text-slate-600">•</span>
          <span className="flex items-center gap-1.5 text-slate-300">
            👧 100% Solo Female Friendly
          </span>
          <span className="hidden sm:inline text-slate-600">•</span>
          <span className="flex items-center gap-1.5 text-amber-400">
            📸 Free HD Reel & Photo Moments
          </span>
        </div>

      </div>
    </section>
  );
}
