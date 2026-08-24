"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TripsSection from "@/components/TripsSection";
import FeaturedItinerarySection from "@/components/FeaturedItinerarySection";
import InclusionsExclusions from "@/components/InclusionsExclusions";
import CaptainsAndSafety from "@/components/CaptainsAndSafety";
import ReviewsWall from "@/components/ReviewsWall";
import AdvanceBookingBanner from "@/components/AdvanceBookingBanner";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import FloatingWhatsAppBar from "@/components/FloatingWhatsAppBar";
import ItineraryModal from "@/components/ItineraryModal";
import CalendarDownloadModal from "@/components/CalendarDownloadModal";
import { Trip } from "@/data/tripsData";

export default function Home() {
  const [selectedTripForModal, setSelectedTripForModal] = useState<Trip | null>(null);
  const [isCalendarModalOpen, setIsCalendarModalOpen] = useState<boolean>(false);

  const handleOpenCalendar = () => setIsCalendarModalOpen(true);
  const handleCloseCalendar = () => setIsCalendarModalOpen(false);

  const handleOpenTripModal = (trip: Trip) => setSelectedTripForModal(trip);
  const handleCloseTripModal = () => setSelectedTripForModal(null);

  const handleExploreTripsScroll = () => {
    const tripsElement = document.getElementById("trips");
    if (tripsElement) {
      tripsElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#090d16] text-slate-100 relative">
      {/* Sticky Header */}
      <Navbar onOpenCalendar={handleOpenCalendar} />

      {/* Hero Section */}
      <HeroSection 
        onOpenCalendar={handleOpenCalendar} 
        onExploreTrips={handleExploreTripsScroll} 
      />

      {/* Upcoming Group Trips (Primary Feature Grid) */}
      <TripsSection onSelectTripForItinerary={handleOpenTripModal} />

      {/* Interactive Day-by-Day Itinerary Viewer (For Flagship Trip) */}
      <FeaturedItinerarySection />

      {/* Inclusions vs. Exclusions Side-by-Side Comparison Box */}
      <InclusionsExclusions />

      {/* Meet Your Trip Captains & Safety / Solo Female Traveler Section */}
      <CaptainsAndSafety />

      {/* Community Wall / Tripper Reviews */}
      <ReviewsWall />

      {/* Direct WhatsApp Booking & Advance Policy Banner */}
      <AdvanceBookingBanner />

      {/* Frequently Asked Questions */}
      <FAQSection />

      {/* Footer */}
      <Footer />

      {/* Mobile-First Sticky Floating WhatsApp Bar */}
      <FloatingWhatsAppBar onOpenCalendar={handleOpenCalendar} />

      {/* Deep-Dive Itinerary Modal */}
      <ItineraryModal 
        trip={selectedTripForModal} 
        onClose={handleCloseTripModal} 
      />

      {/* Annual Trip Calendar Modal */}
      <CalendarDownloadModal 
        isOpen={isCalendarModalOpen} 
        onClose={handleCloseCalendar} 
      />
    </main>
  );
}
