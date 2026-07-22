"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function SpecialOffer() {
  return (
    <section className="relative overflow-hidden bg-background py-24 2xl:py-32 border-y border-white/5">
      {/* Background Image Setup */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=1980&auto=format&fit=crop"
          alt="Luxury Bridal Makeup"
          fill
          className="object-cover object-top opacity-30 grayscale-[50%] mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
      </div>

      <div className="mx-auto max-w-[1600px] px-6 md:px-12 relative z-10">
        <div className="max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-6 flex items-center gap-2">
              <Sparkles size={16} className="text-primary" />
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Premium Bridal Makeup
              </span>
            </div>
            
            <h2 className="font-serif text-5xl md:text-7xl text-white mb-6 leading-tight">
              <span className="font-light">Your Perfect</span> <br />
              <span className="italic text-primary">Wedding Look.</span>
            </h2>
            
            <p className="text-secondary-text font-light text-sm md:text-base mb-10 max-w-xl leading-relaxed">
              Walk down the aisle with absolute confidence. Our internationally trained bridal artists specialize in HD and airbrush makeup to give you a flawless, long-lasting glow on your most important day.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#contact"
                className="group relative overflow-hidden rounded-full bg-primary px-8 py-4 transition-all duration-500 hover:shadow-[0_0_30px_rgba(200,155,123,0.4)]"
              >
                <div className="absolute inset-0 w-0 bg-gradient-to-r from-primary to-primary-hover transition-all duration-500 ease-out group-hover:w-full" />
                <span className="relative z-10 flex items-center justify-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest text-background">
                  Book Consultation <ArrowRight size={16} />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
