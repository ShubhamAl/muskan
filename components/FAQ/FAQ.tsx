"use client";

import { faqs } from "@/data/faq";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(faqs[0].id);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="relative bg-secondary-background py-24 2xl:py-32">
      <div className="mx-auto max-w-[1000px] px-6 md:px-12 relative z-10">
        
        {/* Elegant Section Header */}
        <div className="mb-20 flex flex-col items-center text-center">
          <span className="mb-4 inline-block font-sans text-xs uppercase tracking-[0.3em] text-primary">
            Have Questions?
          </span>
          <h2 className="font-serif text-5xl text-white sm:text-6xl">
            <span className="font-light">Client</span> <span className="text-primary italic">Inquiries</span>
          </h2>
          <p className="mt-6 max-w-xl font-sans text-sm font-light text-secondary-text leading-relaxed mx-auto">
            Everything you need to know about our services, bookings, and what to expect during your visit.
          </p>
        </div>

        {/* Accordion List */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div 
                key={faq.id} 
                className={`group relative rounded-2xl border transition-all duration-500 overflow-hidden ${
                  isOpen 
                    ? "border-primary/50 bg-cards shadow-[0_10px_30px_rgba(0,0,0,0.2)] z-10" 
                    : "border-white/5 bg-cards hover:border-primary/20"
                }`}
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="flex w-full items-center justify-between p-6 text-left focus:outline-none md:p-8"
                >
                  <span className={`font-serif text-2xl md:text-3xl transition-colors duration-300 pr-4 ${
                    isOpen ? "text-primary" : "text-white"
                  }`}>
                    {faq.question}
                  </span>
                  
                  {/* Elegant Icon Box */}
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${
                    isOpen 
                      ? "bg-primary text-background rotate-180" 
                      : "bg-white/5 text-white group-hover:bg-primary/20 group-hover:text-primary"
                  }`}>
                    {isOpen ? <Minus size={20} strokeWidth={1.5} /> : <Plus size={20} strokeWidth={1.5} />}
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="p-6 md:p-8 pt-0 md:pt-0">
                        <div className="h-[1px] w-12 bg-primary/30 mb-6" />
                        <p className="font-sans text-sm font-light leading-relaxed text-secondary-text">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
