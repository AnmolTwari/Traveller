"use client";

import React from "react";
import { 
  Compass, 
  Heart, 
  Mail, 
  MapPin, 
  MessageCircle, 
  Phone, 
  ShieldCheck, 
  Sparkles 
} from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import { BRAND_CONFIG, generateWhatsAppLink } from "@/data/tripsData";

export default function Footer() {
  const whatsAppGeneral = generateWhatsAppLink({
    userNote: `Hi from the ${BRAND_CONFIG.name} website! Looking forward to joining an upcoming group trip.`
  });

  return (
    <footer className="bg-[#05070d] border-t border-slate-800/80 text-slate-400 text-xs pt-16 pb-28 sm:pb-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/60">
          
          {/* Brand Info (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-md">
                <Compass className="w-6 h-6 text-slate-950 stroke-[2.2]" />
              </div>
              <span className="text-xl font-extrabold text-white font-['Outfit']">
                {BRAND_CONFIG.name}
              </span>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              We curate high-energy, safe, small-group adventure trips across India for solo backpackers, working professionals, and curious souls. Say goodbye to boring tourist circuits.
            </p>

            {/* Social handles */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pink-500/10 hover:bg-pink-500/20 text-pink-300 font-semibold border border-pink-500/30 transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-pink-400" />
                <span>{BRAND_CONFIG.instagramHandle}</span>
              </a>

              <a
                href={whatsAppGeneral}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Helpline</span>
              </a>
            </div>
          </div>

          {/* Quick Expeditions Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-['Outfit'] uppercase tracking-wider">
              Curated Trips
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#trips" className="hover:text-amber-400 transition-colors">Spiti Valley 4x4 Expedition</a></li>
              <li><a href="#trips" className="hover:text-amber-400 transition-colors">Meghalaya Rainforest & Caves</a></li>
              <li><a href="#trips" className="hover:text-amber-400 transition-colors">Goa Secret Waterfalls & Villa</a></li>
              <li><a href="#trips" className="hover:text-amber-400 transition-colors">Kashmir Autumn & Valleys</a></li>
              <li><a href="#trips" className="hover:text-amber-400 transition-colors">Custom Corporate/College Trips</a></li>
            </ul>
          </div>

          {/* Experience & Safety */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-['Outfit'] uppercase tracking-wider">
              Safety & Trust
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#captains" className="hover:text-amber-400 transition-colors">Solo Female Safety Standards</a></li>
              <li><a href="#captains" className="hover:text-amber-400 transition-colors">Meet Our Trip Captains</a></li>
              <li><a href="#inclusions" className="hover:text-amber-400 transition-colors">100% Inclusions Transparency</a></li>
              <li><a href="#reviews" className="hover:text-amber-400 transition-colors">Verified Tripper Reviews</a></li>
              <li><a href="#faq" className="hover:text-amber-400 transition-colors">Refund & 1-Year Credit Policy</a></li>
            </ul>
          </div>

          {/* Direct Contact & Booking */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-['Outfit'] uppercase tracking-wider">
              Reach Out
            </h4>
            <div className="space-y-2.5 text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Base Hubs: New Delhi • Guwahati • Panjim</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{BRAND_CONFIG.phoneDisplay}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{BRAND_CONFIG.email}</span>
              </div>
              <div className="pt-2">
                <span className="inline-block bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-bold px-2 py-1 rounded">
                  🕒 Support Hours: {BRAND_CONFIG.supportHours}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright & credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved. Made for adventure lovers across India.
          </div>
          <div className="flex items-center gap-4">
            <a href="#faq" className="hover:text-slate-400 transition-colors">Terms of Service</a>
            <span>•</span>
            <a href="#faq" className="hover:text-slate-400 transition-colors">Cancellation & Booking Policy</a>
            <span>•</span>
            <a href="#faq" className="hover:text-slate-400 transition-colors">Privacy Notice</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
