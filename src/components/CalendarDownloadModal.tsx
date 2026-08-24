"use client";

import React, { useState } from "react";
import { 
  Calendar, 
  CheckCircle2, 
  Download, 
  Flame, 
  MapPin, 
  MessageCircle, 
  ShieldCheck, 
  Sparkles, 
  X 
} from "lucide-react";
import { ACTIVE_TRIPS, BRAND_CONFIG, generateWhatsAppLink } from "@/data/tripsData";

interface CalendarDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CalendarDownloadModal({ isOpen, onClose }: CalendarDownloadModalProps) {
  if (!isOpen) return null;

  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const whatsAppCalendarLink = generateWhatsAppLink({
    userNote: "Hey Captain! Please share the official 2026-2027 Annual Trip Calendar PDF on WhatsApp."
  });

  const handleSimulateDownload = () => {
    // Generate text/markdown downloadable file of the trip calendar
    const calendarContent = `=====================================================
${BRAND_CONFIG.name.toUpperCase()} - ANNUAL EXPEDITIONS CALENDAR (2026-2027)
Instagram: ${BRAND_CONFIG.instagramHandle} | WhatsApp: ${BRAND_CONFIG.phoneDisplay}
=====================================================

1. SPITI VALLEY 4x4 EXPEDITION (7D / 6N) - Ex-Delhi
   - Batch 1: 15th Sep - 21st Sep (Only 3 Seats Left)
   - Batch 2: 29th Sep - 05th Oct (Filling Fast)
   - Batch 3: 13th Oct - 19th Oct (Only 2 Seats Left)
   - Batch 4: 27th Oct - 02nd Nov (Available)
   Starting Price: ₹17,999 (Lock with ₹2,000 token)

2. MEGHALAYA: WATERFALLS & LIVING ROOTS (6D / 5N) - Ex-Guwahati
   - Batch 1: 22nd Sep - 27th Sep (Only 4 Seats Left)
   - Batch 2: 06th Oct - 11th Oct (Filling Fast)
   - Batch 3: 20th Oct - 25th Oct (Only 3 Seats Left)
   - Batch 4: 03rd Nov - 08th Nov (Available)
   Starting Price: ₹16,499 (Lock with ₹2,000 token)

3. GOA MONSOON & SECRET WATERFALLS (4D / 3N) - Ex-Goa
   - Batch 1: 18th Sep - 21st Sep (Only 2 Seats Left)
   - Batch 2: 02nd Oct - 05th Oct (Filling Fast)
   - Batch 3: 16th Oct - 19th Oct (Available)
   - Batch 4: 30th Oct - 02nd Nov (Available)
   Starting Price: ₹11,999 (Lock with ₹2,000 token)

4. KASHMIR AUTUMN WONDERLAND (6D / 5N) - Ex-Srinagar
   - Batch 1: 10th Oct - 15th Oct (Only 4 Seats Left)
   - Batch 2: 24th Oct - 29th Oct (Only 3 Seats Left)
   - Batch 3: 07th Nov - 12th Nov (Filling Fast)
   Starting Price: ₹19,999 (Lock with ₹2,000 token)

=====================================================
BOOKING POLICY:
- Token Advance: ₹2,000 / seat
- Balance: Payable 7 days before departure
- 100% credit transfer for cancellations 15+ days prior.
- WhatsApp Direct: ${BRAND_CONFIG.phoneDisplay}
=====================================================`;

    const blob = new Blob([calendarContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "The_Traveller_Shed_Trip_Calendar_2026_27.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-slate-900 to-amber-950/40 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
                Annual Group Trips Calendar
              </h3>
              <p className="text-xs text-amber-300 font-medium">
                Official 2026-2027 Fixed Departures Schedule
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content list */}
        <div className="p-6 overflow-y-auto space-y-4">
          <p className="text-xs sm:text-sm text-slate-300">
            Plan your leaves in advance! Here is the complete batch schedule for our upcoming curated small-group departures:
          </p>

          <div className="space-y-3">
            {ACTIVE_TRIPS.map((trip) => (
              <div key={trip.id} className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white font-['Outfit']">
                    {trip.title} ({trip.duration})
                  </span>
                  <span className="text-xs font-bold text-amber-400">
                    ₹{trip.startingPrice.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {trip.batches.map((b) => (
                    <span 
                      key={b.id}
                      className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-slate-300"
                    >
                      📅 {b.dateRange} <strong className="text-emerald-400">({b.seatsLeft} left)</strong>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleSimulateDownload}
              className="flex-1 py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{downloadSuccess ? "✓ Calendar Downloaded!" : "Download Calendar File (.txt)"}</span>
            </button>

            <a
              href={whatsAppCalendarLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950" />
              <span>Get PDF on WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
