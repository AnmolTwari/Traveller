"use client";

import React, { useState } from "react";
import { 
  ArrowUpRight, 
  Calendar, 
  Flame, 
  MessageCircle, 
  Send, 
  Sparkles, 
  X 
} from "lucide-react";
import { BRAND_CONFIG, generateWhatsAppLink } from "@/data/tripsData";

interface FloatingWhatsAppBarProps {
  onOpenCalendar: () => void;
}

export default function FloatingWhatsAppBar({ onOpenCalendar }: FloatingWhatsAppBarProps) {
  const [showQuickSheet, setShowQuickSheet] = useState(false);

  const quickWhatsAppUrl = generateWhatsAppLink({
    userNote: "Hi Captain! 👋 I'm exploring trips from your Instagram bio. Can you share seat availability?"
  });

  return (
    <>
      {/* Mobile Sticky Bottom Bar (Visible on mobile/tablet screens < md) */}
      <aside aria-label="Mobile quick booking" className="fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-xl border-t border-slate-800/80 p-3 sm:hidden shadow-2xl shadow-black">
        <div className="flex items-center gap-2">
          {/* Quick Calendar Button */}
          <button
            onClick={onOpenCalendar}
            className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="View calendar"
          >
            <Calendar className="w-5 h-5 text-amber-400" />
          </button>

          {/* Primary High-Converting WhatsApp Action Button */}
          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-600 active:scale-98 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-5 h-5 fill-slate-950" />
            <span>Chat & Book on WhatsApp</span>
          </a>
        </div>
      </aside>

      {/* Floating Desktop Bottom-Right WhatsApp Bubble */}
      <aside aria-label="WhatsApp captain chat" className="hidden sm:flex fixed bottom-6 right-6 z-40 items-center gap-3">
        {/* Helper speech bubble */}
        <div className="glass-panel px-3.5 py-2 rounded-2xl border border-slate-700 shadow-xl text-xs text-slate-200 flex items-center gap-2 animate-bounce" style={{ animationDuration: "3s" }}>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>Captain Sid online on WhatsApp</span>
        </div>

        <a
          href={quickWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-600 via-emerald-500 to-emerald-400 hover:scale-110 active:scale-95 shadow-xl shadow-emerald-500/30 flex items-center justify-center transition-all cursor-pointer"
          title="Chat directly with Captain on WhatsApp"
        >
          <MessageCircle className="w-7 h-7 text-slate-950 fill-slate-950 group-hover:rotate-12 transition-transform" />
        </a>
      </aside>
    </>
  );
}
