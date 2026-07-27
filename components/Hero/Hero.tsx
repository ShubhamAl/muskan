"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-background pt-32 2xl:pt-40">
      
      {/* Soft Gradient Background Overlay */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,rgba(200,155,123,0.15),transparent_50%)]" />

      {/* Main Content Grid */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col-reverse items-center justify-between gap-12 px-6 md:px-12 lg:flex-row lg:gap-16">
        
        {/* Left Column: Elegant Copy & CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-full flex-col items-start lg:w-1/2"
        >
          {/* Elegant badge */}
          <div className="mb-8 flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-5 py-2 backdrop-blur-sm">
            <Sparkles size={16} className="text-primary" />
            <span className="font-sans text-xs uppercase tracking-[0.2em] text-primary">
              Luxury Beauty & Bridal Studio
            </span>
          </div>

          {/* SEO Improvement: Replaced generic H1 with a highly optimized Local SEO heading.
              Using a sr-only span allows us to feed exact keywords to search engines without altering the visual design. */}
          <h1 className="flex flex-col font-serif text-[12vw] leading-[1.1] text-white lg:text-[5.5rem] xl:text-[6.5rem] 2xl:text-[8rem]">
            <span className="sr-only">Muskan Beauty Parlour - Luxury Salon in Diva, Thane</span>
            <span aria-hidden="true" className="font-light">Discover Your</span>
            <span aria-hidden="true" className="text-primary italic">True Glow.</span>
          </h1>

          {/* SEO Improvement: Improved paragraph readability and naturally included keywords like 'premium bridal makeup' and 'Diva, Thane'. */}
          <p className="mt-8 max-w-lg font-sans text-sm text-secondary-text leading-relaxed md:text-base font-light">
            Step into a world of elegance at our premium women's salon in Diva, Thane. Experience luxury bridal makeup, hair styling, and rejuvenating skin care tailored just for you.
          </p>

          {/* Elegant Button */}
          <div className="mt-12 flex flex-col gap-6 sm:flex-row w-full sm:w-auto">
            {/* SEO Improvement: Added descriptive aria-label and optimized CTA text for better conversion ("Book Your Appointment"). */}
            <Link
              href="#contact"
              aria-label="Book your beauty appointment at Muskan Beauty Parlour"
              className="group relative flex items-center justify-center gap-3 overflow-hidden rounded-full bg-primary px-10 py-5 transition-all duration-500 hover:shadow-[0_0_30px_rgba(200,155,123,0.4)] hover:scale-105 w-full sm:w-auto"
            >
              <div className="absolute inset-0 w-0 bg-gradient-to-r from-primary to-primary-hover transition-all duration-500 ease-out group-hover:w-full" />
              <span className="relative z-10 font-sans text-sm font-semibold uppercase tracking-widest text-background">
                Book Your Visit
              </span>
              <ArrowRight size={18} className="relative z-10 text-background transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            
            {/* SEO Improvement: Improved internal anchor link target and added clear aria-label. */}
            <Link
              href="#facilities"
              aria-label="Explore our premium beauty services"
              className="group flex items-center justify-center gap-3 rounded-full border border-white/20 px-10 py-5 transition-all duration-300 hover:border-primary hover:bg-primary/5 w-full sm:w-auto"
            >
              <span className="font-sans text-sm font-medium uppercase tracking-widest text-white transition-colors group-hover:text-primary">
                Explore Treatments
              </span>
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Elegant Image Frame */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full lg:w-1/2 flex justify-center lg:justify-end"
        >
          {/* Soft rounded image frame */}
          <div className="relative aspect-[3/4] w-full max-w-[450px] overflow-hidden rounded-t-[150px] rounded-b-3xl border border-white/10 bg-secondary-background shadow-2xl 2xl:max-w-[550px]">
            <Image
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2069&auto=format&fit=crop"
              alt="A professional beautician applying luxury makeup to a bride at Muskan Beauty Parlour"
              fill
              className="object-cover transition-transform duration-1000 hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            {/* Elegant Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </div>

          {/* Floating Elegant Stat Block */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="absolute -bottom-6 left-4 rounded-2xl border border-white/10 bg-background/60 p-6 backdrop-blur-md md:-left-8 lg:bottom-12 shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
          >
            <div className="flex flex-col items-center justify-center">
              <span className="font-serif text-4xl text-primary">10+</span>
              <span className="mt-1 font-sans text-xs uppercase tracking-widest text-white/80">
                Years of Excellence
              </span>
            </div>
          </motion.div>
        </motion.div>

      </div>
      
    </section>
  );
}
