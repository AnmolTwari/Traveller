"use client";

import React, { useState } from "react";
import { 
  ChevronDown, 
  ChevronUp, 
  HelpCircle, 
  MessageCircle, 
  Sparkles 
} from "lucide-react";
import { FAQS, BRAND_CONFIG, generateWhatsAppLink } from "@/data/tripsData";

export default function FAQSection() {
  const [openId, setOpenId] = useState<string>("faq-1");

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? "" : id);
  };

  const askCustomQuestionWhatsApp = generateWhatsAppLink({
    userNote: "Hey Captain! I have a specific question not listed in the FAQs."
  });

  return (
    <section id="faq" className="py-20 bg-[#090d16] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-amber-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions? We Got Answers.</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Everything you need to know before stepping into the wild with {BRAND_CONFIG.name}.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? "bg-slate-900/90 border-amber-500/40 shadow-lg shadow-amber-500/5"
                    : "bg-slate-900/40 border-slate-800/80 hover:border-slate-700"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full p-5 flex items-center justify-between text-left cursor-pointer gap-4"
                >
                  <span className="text-sm sm:text-base font-bold text-white font-['Outfit']">
                    {faq.question}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-slate-800/80 flex items-center justify-center shrink-0 text-amber-400">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 animate-in fade-in duration-200">
                    <p>{faq.answer}</p>
                    <span className="inline-block mt-3 px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-amber-400/80">
                      Category: {faq.category}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Box */}
        <div className="mt-10 p-5 rounded-2xl glass-panel border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-sm font-bold text-white font-['Outfit']">
              Still have a specific question?
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Talk directly with a trip leader on WhatsApp — no automated bot replies!
            </p>
          </div>

          <a
            href={askCustomQuestionWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20 transition-all flex items-center gap-1.5 shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-slate-950" />
            <span>Chat Directly on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
}
