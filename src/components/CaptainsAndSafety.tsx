"use client";

import React from "react";
import Image from "next/image";
import { 
  Award, 
  CheckCircle2, 
  Heart, 
  HeartPulse, 
  MapPin, 
  MessageCircle, 
  Mountain, 
  ShieldCheck, 
  Sparkles, 
  Users 
} from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import { CAPTAINS, SAFETY_PROTOCOLS, BRAND_CONFIG, generateWhatsAppLink } from "@/data/tripsData";

export default function CaptainsAndSafety() {
  const askCaptainWhatsApp = generateWhatsAppLink({
    userNote: "Hey! I had a quick safety/trip question for the trip captains before joining a batch."
  });

  return (
    <section id="captains" className="py-20 bg-slate-950 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-amber-500/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-emerald-500/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Certified Wilderness Leaders</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Meet Your Trip Captains
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
            Our trip captains are certified wilderness first-responders, avid storytellers, and master vibe-curators who turn strangers into a tight-knit travel family.
          </p>
        </div>

        {/* Captain Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CAPTAINS.map((captain) => (
            <div
              key={captain.id}
              className="glass-panel rounded-3xl overflow-hidden border border-slate-800 hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:shadow-amber-500/10 group"
            >
              <div>
                {/* Captain Image */}
                <div className="relative h-64 w-full bg-slate-900 overflow-hidden">
                  <Image
                    src={captain.image}
                    alt={captain.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                  
                  {/* Top Stats Tag */}
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-amber-300 text-xs font-bold shadow-lg">
                      {captain.experience}
                    </span>
                  </div>

                  {/* Bottom Image Overlay: Instagram Handle */}
                  <div className="absolute bottom-3 right-3">
                    <a
                      href={BRAND_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-pink-500/20 backdrop-blur-md border border-pink-500/40 text-pink-300 text-xs font-semibold hover:bg-pink-500/30 transition-colors"
                    >
                      <InstagramIcon className="w-3.5 h-3.5 text-pink-400" />
                      <span>{captain.instaHandle}</span>
                    </a>
                  </div>
                </div>

                {/* Info Container */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-white font-['Outfit'] group-hover:text-amber-400 transition-colors">
                      {captain.name}
                    </h3>
                    <p className="text-xs font-semibold text-amber-400 mt-0.5">
                      {captain.role}
                    </p>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {captain.bio}
                  </p>

                  {/* Certifications Badges */}
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1.5">
                      Safety & Certifications:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {captain.certifications.map((cert, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-[10px] font-semibold flex items-center gap-1"
                        >
                          <ShieldCheck className="w-3 h-3 text-emerald-400" />
                          <span>{cert}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Favorite Secret Spot */}
                  <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400">
                    <strong className="text-slate-200">Favorite Secret Trail: </strong>
                    <span>{captain.favoriteSpot}</span>
                  </div>
                </div>
              </div>

              {/* Bottom Quick Chat */}
              <div className="p-4 bg-slate-900/80 border-t border-slate-800">
                <a
                  href={askCaptainWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 hover:border-amber-500/40 transition-all flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-amber-400" />
                  <span>Ask {captain.name.split(" ")[0]} a Question</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Solo Female & Community Safety Section */}
        <div className="mt-16 glass-panel rounded-3xl p-6 sm:p-10 border border-emerald-500/30 relative overflow-hidden">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Safety First Architecture</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white font-['Outfit']">
              Engineered for Solo Female Travelers & First-Timers
            </h3>
            <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
              We know taking your first solo trip can feel daunting. Here is how we guarantee complete physical, psychological, and logistical safety on every single departure.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SAFETY_PROTOCOLS.map((proto, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block bg-emerald-500/15 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/30 mb-3">
                    {proto.badge}
                  </span>
                  <h4 className="text-base font-bold text-white font-['Outfit'] mb-2">
                    {proto.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {proto.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Social Proof Quote */}
          <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Over 650+ solo female explorers joined {BRAND_CONFIG.name} in 2025/26.</span>
            </div>
            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 hover:underline font-semibold flex items-center gap-1"
            >
              <span>Watch Tripper Testimonial Highlights on Instagram</span>
              <span>→</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
