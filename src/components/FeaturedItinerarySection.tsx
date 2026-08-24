"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  ArrowRight, 
  Bed, 
  Calendar, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Compass, 
  Flame, 
  MapPin, 
  MessageCircle, 
  Mountain, 
  ShieldCheck, 
  Sparkles, 
  Utensils 
} from "lucide-react";
import { ACTIVE_TRIPS, generateWhatsAppLink } from "@/data/tripsData";

export default function FeaturedItinerarySection() {
  // Use Spiti Valley as the featured flagship itinerary
  const featuredTrip = ACTIVE_TRIPS[0];
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [expandedDays, setExpandedDays] = useState<{ [day: number]: boolean }>({
    1: true,
    2: false,
    3: false,
    4: false,
    5: false,
    6: false,
    7: false,
  });

  const toggleDayAccordion = (day: number) => {
    setExpandedDays((prev) => ({
      ...prev,
      [day]: !prev[day],
    }));
    setSelectedDay(day);
  };

  const whatsAppLink = generateWhatsAppLink({
    tripTitle: featuredTrip.title,
    batchDate: featuredTrip.batches[0]?.dateRange,
    guestsCount: 1,
    userNote: "I was checking the day-by-day Spiti itinerary on your website! Wanted to book my seat."
  });

  return (
    <section id="itinerary-sample" className="py-20 bg-slate-950 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-amber-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-orange-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>Interactive Route Breakdown</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight">
            How Your 7-Day Adventure Unfolds
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
            Featured Expedition: <strong className="text-amber-400">{featuredTrip.title} ({featuredTrip.duration})</strong>. See the exact route, stay comfort level, and included meals day by day.
          </p>
        </div>

        {/* Desktop & Mobile Dual Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Day by Day Collapsible Timeline List (7 cols) */}
          <div className="lg:col-span-7 space-y-3.5">
            {featuredTrip.itinerary.map((dayPlan) => {
              const isExpanded = expandedDays[dayPlan.day];
              const isSelected = selectedDay === dayPlan.day;

              return (
                <div
                  key={dayPlan.day}
                  className={`rounded-2xl transition-all duration-200 border ${
                    isSelected
                      ? "bg-slate-900/90 border-amber-500/50 shadow-lg shadow-amber-500/5"
                      : "bg-slate-900/40 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  {/* Collapsible Header Button */}
                  <button
                    type="button"
                    onClick={() => toggleDayAccordion(dayPlan.day)}
                    className="w-full p-4 sm:p-5 flex items-center justify-between text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      {/* Day Number Circle */}
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-sm shrink-0 transition-colors ${
                        isSelected 
                          ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30 font-['Outfit']" 
                          : "bg-slate-800 text-slate-300"
                      }`}>
                        D{dayPlan.day}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                            DAY {dayPlan.day}
                          </span>
                          {dayPlan.altitude && (
                            <span className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                              {dayPlan.altitude}
                            </span>
                          )}
                        </div>
                        <h3 className="text-sm sm:text-base font-bold text-white font-['Outfit'] mt-0.5">
                          {dayPlan.title}
                        </h3>
                        <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                          <span>{dayPlan.route}</span>
                        </p>
                      </div>
                    </div>

                    <div className="ml-2 text-slate-400">
                      {isExpanded ? <ChevronUp className="w-5 h-5 text-amber-400" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </button>

                  {/* Collapsible Content */}
                  {isExpanded && (
                    <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-slate-800/80 space-y-3.5 animate-in fade-in duration-200">
                      {/* Highlights */}
                      <div className="space-y-1.5">
                        <span className="text-xs font-semibold text-slate-300">Key Moments:</span>
                        {dayPlan.highlights.map((h, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>

                      {/* Meals and Stay Badges */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                        <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-950/70 border border-slate-800/80">
                          <Utensils className="w-4 h-4 text-emerald-400 shrink-0" />
                          <div className="text-xs">
                            <span className="text-[10px] text-slate-400 block">Meals Included</span>
                            <span className="font-semibold text-slate-200">{dayPlan.meals}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-950/70 border border-slate-800/80">
                          <Bed className="w-4 h-4 text-amber-400 shrink-0" />
                          <div className="text-xs">
                            <span className="text-[10px] text-slate-400 block">Stay Comfort</span>
                            <span className="font-semibold text-slate-200">{dayPlan.stay}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Visual Summary & Instant Action Card (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            
            {/* Visual Card */}
            <div className="glass-panel rounded-3xl overflow-hidden border border-slate-800 p-6 space-y-5 shadow-2xl">
              <div className="relative h-52 w-full rounded-2xl overflow-hidden bg-slate-900">
                <Image
                  src={
                    featuredTrip.itinerary.find((d) => d.day === selectedDay)?.image ||
                    featuredTrip.coverImage
                  }
                  alt={featuredTrip.title}
                  fill
                  className="object-cover transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                  <span className="bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg font-semibold">
                    📍 Day {selectedDay} Visual Snippet
                  </span>
                  <span className="bg-amber-500 text-slate-950 font-bold px-2 py-0.5 rounded">
                    ⭐ 4.96 Rating
                  </span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Next Upcoming Batch</span>
                  <span className="text-xs font-bold text-emerald-400">⚡ 3 Seats Left</span>
                </div>
                <div className="text-lg font-bold text-white font-['Outfit'] mt-1">
                  15th Sep - 21st Sep (Ex-Delhi)
                </div>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-2xl font-extrabold text-amber-400 font-['Outfit']">
                    ₹{featuredTrip.startingPrice.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs text-slate-400 line-through">
                    ₹{featuredTrip.originalPrice.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs text-emerald-400 font-semibold ml-auto">
                    (₹2,000 token advance)
                  </span>
                </div>
              </div>

              {/* Inclusions bullet points */}
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Dedicated 4x4 / Tempo Traveler with mountain ace</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Swiss Camps at Chandratal & Boutique Homestays</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Daily hot breakfast & dinner + oxygen cylinder</span>
                </div>
              </div>

              {/* Direct WhatsApp Action */}
              <a
                href={whatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-extrabold text-sm shadow-xl shadow-emerald-500/20 hover:scale-102 transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5 fill-slate-950" />
                <span>Inquire / Lock Seat on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <div className="text-center">
                <span className="text-[11px] text-slate-400">
                  ⚡ <strong>1-Tap Pre-filled WhatsApp message.</strong> No endless forms.
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
