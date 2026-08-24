"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  ArrowRight, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Compass, 
  Flame, 
  Heart, 
  MapPin, 
  MessageCircle, 
  ShieldCheck, 
  Sparkles, 
  Star, 
  Users 
} from "lucide-react";
import { ACTIVE_TRIPS, Trip, Batch, generateWhatsAppLink } from "@/data/tripsData";

interface TripsSectionProps {
  onSelectTripForItinerary: (trip: Trip) => void;
}

export default function TripsSection({ onSelectTripForItinerary }: TripsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  
  // Track selected batch ID for each trip so user can toggle batches right on the card!
  const [selectedBatches, setSelectedBatches] = useState<{ [tripId: string]: string }>(() => {
    const initial: { [key: string]: string } = {};
    ACTIVE_TRIPS.forEach((trip) => {
      if (trip.batches.length > 0) {
        initial[trip.id] = trip.batches[0].id;
      }
    });
    return initial;
  });

  const categories = ["All", "Himalayas", "Northeast", "Coastal", "Autumn Special"];

  const filteredTrips = selectedCategory === "All"
    ? ACTIVE_TRIPS
    : ACTIVE_TRIPS.filter((t) => t.category === selectedCategory);

  const handleSelectBatch = (tripId: string, batchId: string) => {
    setSelectedBatches((prev) => ({
      ...prev,
      [tripId]: batchId,
    }));
  };

  return (
    <section id="trips" className="py-20 bg-[#090d16] relative">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-orange-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>Curated Group Departures</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Upcoming Group Expeditions
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
            Handpicked itineraries, verified boutique stays, certified captains, and small batches of 12-16 fun trippers. Pick your destination & batch date below.
          </p>

          {/* Category Filter Chips */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 font-bold"
                    : "bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-800 hover:border-slate-700"
                }`}
              >
                {cat === "All" && "✨ All Departures"}
                {cat === "Himalayas" && "🏔️ Himalayas"}
                {cat === "Northeast" && "🌿 Northeast"}
                {cat === "Coastal" && "🌊 Coastal"}
                {cat === "Autumn Special" && "🍂 Autumn Special"}
              </button>
            ))}
          </div>
        </div>

        {/* Trips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTrips.map((trip) => {
            const currentBatchId = selectedBatches[trip.id] || trip.batches[0]?.id;
            const currentBatch = trip.batches.find((b) => b.id === currentBatchId) || trip.batches[0];

            // WhatsApp link for this specific trip and selected batch
            const whatsAppLink = generateWhatsAppLink({
              tripTitle: trip.title,
              batchDate: currentBatch?.dateRange,
              guestsCount: 1,
              userNote: `Interested in ${trip.exLocation} batch.`
            });

            return (
              <div
                key={trip.id}
                className="glass-panel rounded-3xl overflow-hidden flex flex-col border border-slate-800/80 hover:border-amber-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/10 group"
              >
                {/* Image Container with Badges */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-900">
                  <Image
                    src={trip.coverImage}
                    alt={trip.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    {/* Duration Badge */}
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-white text-xs font-bold shadow-lg">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      <span>{trip.duration}</span>
                    </div>

                    {/* Urgency Badge */}
                    <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500/90 text-slate-950 text-xs font-extrabold shadow-lg shadow-amber-500/30 animate-pulse">
                      <Flame className="w-3.5 h-3.5 fill-slate-950" />
                      <span>{currentBatch?.status || trip.urgencyBadge}</span>
                    </div>
                  </div>

                  {/* Bottom Image Overlay: Starting City & Rating */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-xs font-semibold text-slate-200 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      <span>{trip.exLocation}</span>
                    </div>

                    <div className="flex items-center gap-1 text-xs font-bold text-amber-400 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{trip.rating}</span>
                      <span className="text-slate-400 font-normal">({trip.reviewsCount})</span>
                    </div>
                  </div>
                </div>

                {/* Content Container */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    {/* Trip Title */}
                    <h3 className="text-xl sm:text-2xl font-bold text-white font-['Outfit'] group-hover:text-amber-400 transition-colors">
                      {trip.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1 line-clamp-2">
                      {trip.tagline}
                    </p>

                    {/* Batch Date Selector (Interactive Chips) */}
                    <div className="mt-4 pt-3 border-t border-slate-800/80">
                      <div className="flex items-center justify-between text-xs font-semibold mb-2">
                        <span className="text-slate-300 flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-amber-400" />
                          <span>Select Batch Date:</span>
                        </span>
                        <span className="text-emerald-400 font-medium text-[11px]">
                          {currentBatch?.seatsLeft} seats left
                        </span>
                      </div>

                      {/* Batches Pill Buttons */}
                      <div className="grid grid-cols-2 gap-1.5">
                        {trip.batches.map((batch) => (
                          <button
                            key={batch.id}
                            type="button"
                            onClick={() => handleSelectBatch(trip.id, batch.id)}
                            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium text-left transition-all border cursor-pointer ${
                              currentBatchId === batch.id
                                ? "bg-amber-500/15 border-amber-500/80 text-amber-300 font-bold shadow-sm shadow-amber-500/20"
                                : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                            }`}
                          >
                            <div className="truncate">{batch.dateRange}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Key Highlights Snippet */}
                    <div className="mt-4 space-y-1.5 text-xs text-slate-300">
                      {trip.highlights.slice(0, 2).map((hl, idx) => (
                        <div key={idx} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pricing and Action CTAs */}
                  <div className="pt-4 border-t border-slate-800/80">
                    <div className="flex items-baseline justify-between mb-3.5">
                      <div>
                        <span className="text-[11px] text-slate-400 block font-medium">Starting from</span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-extrabold text-white font-['Outfit']">
                            ₹{trip.startingPrice.toLocaleString("en-IN")}
                          </span>
                          <span className="text-xs text-slate-500 line-through">
                            ₹{trip.originalPrice.toLocaleString("en-IN")}
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="inline-block bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded">
                          ₹2,000 Advance Token
                        </span>
                        <span className="block text-[10px] text-slate-400 mt-0.5">Per traveler</span>
                      </div>
                    </div>

                    {/* Two Primary Action Buttons */}
                    <div className="grid grid-cols-2 gap-2.5">
                      {/* View Itinerary Button */}
                      <button
                        onClick={() => onSelectTripForItinerary(trip)}
                        className="w-full py-2.5 px-3 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-bold border border-slate-700 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>Itinerary</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      {/* Book on WhatsApp Button (Dynamic pre-filled) */}
                      <a
                        href={whatsAppLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 text-xs font-extrabold shadow-md shadow-emerald-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
                      >
                        <MessageCircle className="w-4 h-4 fill-slate-950" />
                        <span>Book Seat</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Assurance Note */}
        <div className="mt-12 p-4 rounded-2xl glass-amber max-w-2xl mx-auto text-center">
          <p className="text-xs sm:text-sm text-amber-200 font-medium">
            🔥 <strong>Need a customized date or private group batch?</strong> We curate private departures for college reunions, corporate getaways, and friend circles with 8+ travelers.
          </p>
        </div>

      </div>
    </section>
  );
}
