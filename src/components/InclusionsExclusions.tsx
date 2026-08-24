"use client";

import React from "react";
import { 
  AlertCircle, 
  Bed, 
  Camera, 
  Car, 
  CheckCircle2, 
  Coffee, 
  Compass, 
  FileCheck, 
  Flame, 
  HeartPulse, 
  Info, 
  PlaneTakeoff, 
  ShieldCheck, 
  Sparkles, 
  Utensils, 
  XCircle 
} from "lucide-react";
import { INCLUSIONS_AND_EXCLUSIONS, BRAND_CONFIG } from "@/data/tripsData";

export default function InclusionsExclusions() {
  return (
    <section id="inclusions" className="py-20 bg-[#090d16] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-emerald-500/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>100% Transparent Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Inclusions vs. Exclusions
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
            No asterisks, no hidden surcharges at the end of the trip. Here is our complete, transparent checklist of everything covered and what you need to manage.
          </p>
        </div>

        {/* Side-by-Side Comparison Box */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* INCLUSIONS BOX (Left) */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-emerald-500/30 flex flex-col justify-between shadow-xl shadow-emerald-500/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-6 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
                      What's Included
                    </h3>
                    <p className="text-xs text-emerald-400 font-medium mt-0.5">
                      Handled 100% by {BRAND_CONFIG.name}
                    </p>
                  </div>
                </div>

                <span className="hidden sm:inline bg-emerald-500/10 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/20">
                  8 Key Inclusions
                </span>
              </div>

              {/* Items List */}
              <div className="mt-6 space-y-4">
                {INCLUSIONS_AND_EXCLUSIONS.inclusions.map((item, index) => (
                  <div 
                    key={index}
                    className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex items-start gap-3.5 hover:border-emerald-500/30 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white font-['Outfit']">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Highlight */}
            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>Plus: Free HD group photography & curated trip reels!</span>
            </div>
          </div>

          {/* EXCLUSIONS BOX (Right) */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 flex flex-col justify-between shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-3xl pointer-events-none" />

            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-6 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                    <XCircle className="w-6 h-6 text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
                      What's Not Included
                    </h3>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">
                      To be arranged / managed by the traveler
                    </p>
                  </div>
                </div>

                <span className="hidden sm:inline bg-slate-800 text-slate-400 text-xs font-bold px-3 py-1 rounded-full border border-slate-700">
                  Zero Hidden Costs
                </span>
              </div>

              {/* Items List */}
              <div className="mt-6 space-y-4">
                {INCLUSIONS_AND_EXCLUSIONS.exclusions.map((item, index) => (
                  <div 
                    key={index}
                    className="p-3.5 rounded-2xl bg-slate-900/40 border border-slate-800/80 flex items-start gap-3.5 hover:border-slate-700 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <XCircle className="w-4 h-4 text-red-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-200 font-['Outfit']">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Transparency Notice Box */}
              <div className="mt-6 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
                  <Info className="w-4 h-4 shrink-0" />
                  <span>Why isn't lunch included during highway road travel?</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  During road transitions between mountain passes and valleys, our trippers love stopping at authentic roadside dhabas and local cafés where everyone can choose their own dietary preferences (Maggi, Momos, Siddu, or Thalis).
                </p>
              </div>
            </div>

            {/* Bottom Highlight */}
            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center gap-2 text-xs text-slate-400 font-medium">
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
              <span>We assist with recommended flight and train timings on WhatsApp.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
