"use client";

import React from "react";
import { 
  ArrowRight, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Flame, 
  HeartHandshake, 
  Lock, 
  MessageCircle, 
  RotateCcw, 
  ShieldCheck, 
  Sparkles, 
  Zap 
} from "lucide-react";
import { BRAND_CONFIG, generateWhatsAppLink } from "@/data/tripsData";

export default function AdvanceBookingBanner() {
  const whatsAppBookingUrl = generateWhatsAppLink({
    userNote: "Hey Captain! I want to lock my seat with the ₹2,000 advance token for an upcoming trip."
  });

  return (
    <section className="py-16 bg-slate-950 relative overflow-hidden">
      {/* Radiant Glow */}
      <div className="absolute inset-0 bg-radial-hero pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border-2 border-amber-500/50 shadow-2xl shadow-amber-500/10 relative overflow-hidden text-center flex flex-col items-center">
          
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500 text-slate-950 text-xs sm:text-sm font-extrabold uppercase tracking-wide mb-6 shadow-lg shadow-amber-500/30">
            <Lock className="w-4 h-4 stroke-[2.5]" />
            <span>Zero Stress Booking Policy</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-5xl font-black text-white font-['Outfit'] tracking-tight max-w-2xl leading-tight">
            Lock Your Seat with Just <span className="text-gradient-amber">₹2,000 Advance</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
            Don't let FOMO hit when the batch fills up. Secure your spot today with a minimal token. The balance amount is payable only <strong>7 days before departure</strong>.
          </p>

          {/* 3 Value Pillars */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full text-left">
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4 text-amber-400" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white font-['Outfit']">Instant WhatsApp Pass</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Seat confirmation voucher issued within 5 minutes on WhatsApp.</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                <RotateCcw className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white font-['Outfit']">1-Year Credit Voucher</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Plans changed? Transfer 100% advance to any future trip (15+ days prior).</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white font-['Outfit']">Verified Co-Trippers</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Pre-screened like-minded 18-35 age cohort for maximum community synergy.</p>
              </div>
            </div>
          </div>

          {/* Action CTA */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <a
              href={whatsAppBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-black text-sm sm:text-base shadow-2xl shadow-emerald-500/30 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2.5"
            >
              <MessageCircle className="w-5 h-5 fill-slate-950" />
              <span>Lock My Seat on WhatsApp Now</span>
              <ArrowRight className="w-5 h-5 stroke-[2.5]" />
            </a>
          </div>

          <div className="mt-4 text-[11px] text-slate-400">
            ⚡ Quick 1-minute booking • No paperwork required • 100% secure UPI & NetBanking
          </div>

        </div>
      </div>
    </section>
  );
}
