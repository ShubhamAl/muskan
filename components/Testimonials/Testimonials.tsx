"use client";

import { testimonials } from "@/data/testimonials";
import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export function Testimonials() {
  // We duplicate the testimonials array to create a seamless infinite loop
  const infiniteTestimonials = [...testimonials, ...testimonials, ...testimonials];
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section id="testimonials" className="relative bg-background py-24 2xl:py-32 overflow-hidden">
      {/* Soft Glow Background */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,rgba(200,155,123,0.05),transparent_70%)]" />

      {/* Elegant Section Header */}
      <div className="mx-auto max-w-[1600px] px-6 md:px-12 relative z-10 mb-20 text-center">
        <span className="mb-4 inline-block font-sans text-xs uppercase tracking-[0.3em] text-primary">
          Client Love
        </span>
        <h2 className="font-serif text-5xl text-white sm:text-6xl">
          <span className="font-light">Real</span> <span className="text-primary italic">Transformations</span>
        </h2>
      </div>

      {/* Continuous Marquee Container */}
      <div 
        className="relative z-10 flex w-full cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        role="region"
        aria-label="Client Testimonials Slider"
        tabIndex={0}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
      >
        {/* Left/Right Fade Masks so the cards don't cut off sharply at the screen edges */}
        <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-20 w-16 bg-gradient-to-r from-background to-transparent md:w-32" />
        <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-20 w-16 bg-gradient-to-l from-background to-transparent md:w-32" />

        <motion.div
          animate={{
            x: ["0%", "-50%"]
          }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 40,
          }}
          // Pauses the animation if the user hovers over the cards to read them
          style={{ animationPlayState: isHovered ? "paused" : "running" }}
          className="flex w-fit gap-8 pl-8 pr-4"
        >
          {infiniteTestimonials.map((testimonial, i) => (
            <div 
              key={i} 
              role="group"
              aria-label={`Testimonial from ${testimonial.name}`}
              className="group relative flex w-[350px] shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-white/5 bg-cards p-10 transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:bg-white/[0.03] hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] md:w-[450px]"
            >
              {/* Elegant Background Quote Icon */}
              <div className="absolute right-6 top-6 z-0 opacity-10 transition-opacity duration-500 group-hover:opacity-20">
                <Quote size={80} className="text-primary" strokeWidth={1} />
              </div>

              <div className="relative z-10 flex flex-col">
                {/* Elegant Stars */}
                <div className="mb-6 flex gap-1 text-primary/40 group-hover:text-primary transition-colors duration-500">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                
                {/* Review Text */}
                <p className="mb-10 font-sans text-sm font-light leading-relaxed text-secondary-text">
                  &quot;{testimonial.text}&quot;
                </p>
              </div>
              
              {/* Reviewer Profile */}
              <div className="relative z-10 mt-auto flex items-center gap-4 border-t border-white/5 pt-6 group-hover:border-primary/20 transition-colors duration-500">
                {/* Rounded Avatar */}
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-primary/30">
                  <Image 
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div>
                  <h4 className="font-serif text-xl text-white">
                    {testimonial.name}
                  </h4>
                  <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-primary mt-1">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
