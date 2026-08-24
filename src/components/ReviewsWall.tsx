"use client";

import React from "react";
import Image from "next/image";
import { 
  CheckCircle2, 
  Heart, 
  MessageCircle, 
  Quote, 
  Sparkles, 
  Star, 
  Users 
} from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import { REVIEWS, BRAND_CONFIG, generateWhatsAppLink } from "@/data/tripsData";

export default function ReviewsWall() {
  const askCommunityWhatsApp = generateWhatsAppLink({
    userNote: "Hey! Can you connect me with past trippers or share recent batch trip reels?"
  });

  return (
    <section id="reviews" className="py-20 bg-[#090d16] relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-amber-500/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/25 text-pink-400 text-xs font-bold uppercase tracking-wider mb-3">
            <InstagramIcon className="w-3.5 h-3.5 text-pink-400" />
            <span>Real Trippers. Real Vibes.</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight">
            The Community Wall
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
            Rated <strong className="text-amber-400">4.9/5</strong> by 1,000+ travelers across India. Check out what solo explorers and friend groups say after joining our expeditions.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="glass-panel rounded-3xl p-6 border border-slate-800 hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between shadow-lg relative group"
            >
              <div>
                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-amber-500/20 mb-3" />

                {/* Star Rating */}
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                  "{review.text}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="mt-6 pt-4 border-t border-slate-800/80">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden bg-slate-800 shrink-0 border border-amber-500/30">
                    <Image
                      src={review.avatar}
                      alt={review.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="overflow-hidden">
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-bold text-white font-['Outfit'] truncate">
                        {review.name}
                      </span>
                      {review.verified && (
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                      )}
                    </div>
                    <span className="text-[11px] text-pink-400 font-medium block truncate">
                      {review.handle}
                    </span>
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
                  <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800 truncate max-w-[140px]">
                    📍 {review.tripName}
                  </span>
                  <span className="text-slate-500">{review.batchDate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram Bio Callout & Social Proof Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-pink-950/20 border border-pink-500/30 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 flex items-center justify-center shadow-lg shadow-pink-500/20 shrink-0">
              <InstagramIcon className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
                Join our 25K+ Instagram Tribe
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                Tag <strong className="text-pink-400 font-semibold">{BRAND_CONFIG.instagramHandle}</strong> to get featured in our batch highlight stories!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-bold text-xs shadow-md shadow-pink-600/20 transition-all text-center"
            >
              Follow on Instagram
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
