"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  ArrowRight, 
  Calendar, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Clock, 
  Flame, 
  HeartHandshake, 
  Info, 
  MapPin, 
  MessageCircle, 
  Minus, 
  Mountain, 
  Plus, 
  ShieldCheck, 
  Sparkles, 
  Star, 
  Utensils, 
  X 
} from "lucide-react";
import confetti from "canvas-confetti";
import { Trip, BRAND_CONFIG, generateWhatsAppLink } from "@/data/tripsData";

interface ItineraryModalProps {
  trip: Trip | null;
  onClose: () => void;
}

export default function ItineraryModal({ trip, onClose }: ItineraryModalProps) {
  if (!trip) return null;

  const [activeDay, setActiveDay] = useState<number>(1);
  const [selectedBatchIndex, setSelectedBatchIndex] = useState<number>(0);
  const [travelerCount, setTravelerCount] = useState<number>(1);
  const [customNote, setCustomNote] = useState<string>("");

  const selectedBatch = trip.batches[selectedBatchIndex] || trip.batches[0];

  const handleIncrement = () => setTravelerCount((prev) => Math.min(prev + 1, 10));
  const handleDecrement = () => setTravelerCount((prev) => Math.max(prev - 1, 1));

  const totalAdvance = travelerCount * 2000;
  const totalPrice = travelerCount * trip.startingPrice;

  const whatsAppLink = generateWhatsAppLink({
    tripTitle: trip.title,
    batchDate: selectedBatch?.dateRange,
    guestsCount: travelerCount,
    userNote: customNote || undefined,
  });

  const handleWhatsAppClick = () => {
    // Trigger celebration confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header with Image & Overview */}
        <div className="relative h-48 sm:h-64 w-full shrink-0">
          <Image
            src={trip.coverImage}
            alt={trip.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-black/40" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 flex items-center justify-center transition-all cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header Info */}
          <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-6">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-xs font-extrabold uppercase">
                {trip.duration}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-slate-900/90 border border-slate-700 text-slate-200 text-xs font-semibold">
                📍 {trip.exLocation}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
                👥 {trip.groupSize}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">
              {trip.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 line-clamp-1 mt-0.5">
              {trip.tagline}
            </p>
          </div>
        </div>

        {/* Modal Body: Two Column / Scrollable Layout */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* Overview text */}
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <p>{trip.overview}</p>
          </div>

          {/* Highlights checklist */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2.5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Expedition Highlights</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {trip.highlights.map((hl, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-slate-300 bg-slate-900/40 p-2 rounded-xl border border-slate-800/50">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Day-by-Day Itinerary Section */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-white font-['Outfit'] flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>Day-by-Day Itinerary Breakdown</span>
              </h4>
              <span className="text-xs text-slate-400">
                Click days to view routes & stays
              </span>
            </div>

            {/* Day Selector Tabs (Mobile scrollable) */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
              {trip.itinerary.map((dayPlan) => (
                <button
                  key={dayPlan.day}
                  type="button"
                  onClick={() => setActiveDay(dayPlan.day)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    activeDay === dayPlan.day
                      ? "bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-md shadow-amber-500/20"
                      : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                  }`}
                >
                  Day {dayPlan.day}
                </button>
              ))}
            </div>

            {/* Active Day Detail Card */}
            {trip.itinerary.map((dayPlan) => {
              if (dayPlan.day !== activeDay) return null;

              return (
                <div 
                  key={dayPlan.day}
                  className="mt-3 p-5 rounded-2xl bg-slate-900/90 border border-amber-500/30 space-y-4 animate-in fade-in duration-150"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <div>
                      <span className="text-[11px] font-extrabold text-amber-400 uppercase tracking-wide">
                        DAY {dayPlan.day}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                        {dayPlan.title}
                      </h3>
                      <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                        <span>{dayPlan.route}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {dayPlan.altitude && (
                        <span className="px-2 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1">
                          <Mountain className="w-3 h-3 text-amber-400" />
                          <span>{dayPlan.altitude}</span>
                        </span>
                      )}
                      <span className={`px-2 py-1 rounded-lg text-xs font-semibold border ${
                        dayPlan.activityLevel === "Challenging" 
                          ? "bg-red-500/10 border-red-500/30 text-red-300"
                          : dayPlan.activityLevel === "Moderate"
                          ? "bg-amber-500/10 border-amber-500/30 text-amber-300"
                          : "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                      }`}>
                        {dayPlan.activityLevel} Pace
                      </span>
                    </div>
                  </div>

                  {/* Day Route Highlights */}
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-slate-300 block">Day Experience:</span>
                    {dayPlan.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Included Meals & Stay Type */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-800/80">
                    <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
                      <Utensils className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div>
                        <span className="text-[10px] text-slate-400 block font-medium">Included Meals</span>
                        <span className="text-xs font-semibold text-slate-200">{dayPlan.meals}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
                      <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                      <div>
                        <span className="text-[10px] text-slate-400 block font-medium">Verified Stay</span>
                        <span className="text-xs font-semibold text-slate-200">{dayPlan.stay}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick WhatsApp Booking & Token Advance Widget */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/30 border border-amber-500/40 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-base font-bold text-white font-['Outfit'] flex items-center gap-2">
                  <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span>Instant WhatsApp Reservation</span>
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Pre-fills message with exact batch, seats & custom notes.
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400 block">Total Est.</span>
                <span className="text-lg font-extrabold text-amber-400 font-['Outfit']">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            {/* Batch Selector and Traveler Counter */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Batch Date Dropdown */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Select Batch Date:
                </label>
                <select
                  value={selectedBatchIndex}
                  onChange={(e) => setSelectedBatchIndex(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-xl px-3 py-2 text-xs font-medium focus:outline-none focus:border-amber-500"
                >
                  {trip.batches.map((b, idx) => (
                    <option key={b.id} value={idx}>
                      {b.dateRange} ({b.status} - {b.seatsLeft} left)
                    </option>
                  ))}
                </select>
              </div>

              {/* Traveler Counter */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Number of Trippers:
                </label>
                <div className="flex items-center justify-between bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5">
                  <span className="text-xs text-slate-300 font-semibold">
                    {travelerCount} {travelerCount === 1 ? "Person (Solo)" : "People"}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleDecrement}
                      className="w-6 h-6 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center text-xs transition cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={handleIncrement}
                      className="w-6 h-6 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center text-xs transition cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Optional Custom Note input */}
            <div>
              <input
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="Optional note (e.g. traveling with girlfriend, pickup query...)"
                className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Advance token summary & WhatsApp CTA */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-800/80">
              <div className="text-center sm:text-left">
                <span className="text-[11px] text-slate-400 block">
                  Lock seats today for:
                </span>
                <span className="text-sm font-extrabold text-emerald-400">
                  ₹{totalAdvance.toLocaleString("en-IN")} Advance Token
                </span>
                <span className="text-[10px] text-slate-500 block">
                  (Rest payable 7 days before departure)
                </span>
              </div>

              <a
                href={whatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-extrabold text-xs sm:text-sm shadow-xl shadow-emerald-500/20 hover:scale-102 active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 fill-slate-950" />
                <span>Reserve Seat via WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Footer Bar inside Modal */}
        <div className="p-3 sm:p-4 bg-slate-900 border-t border-slate-800 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>100% Flexible Transfer Voucher if cancelled 15+ days before departure.</span>
        </div>

      </div>
    </div>
  );
}
