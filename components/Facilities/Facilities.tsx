"use client";

import { facilities } from "@/data/facilities";
import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

// Elegant animation variants
const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } 
  },
};

export function Facilities() {
  return (
    <section id="facilities" className="relative bg-background py-24 2xl:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12 relative z-10">
        
        {/* Elegant Section Header */}
        <div className="mb-20 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="mb-4 inline-block font-sans text-xs uppercase tracking-[0.3em] text-primary">
              Our Expertise
            </span>
            {/* SEO Improvement: Integrated Local SEO targeted keywords naturally into the heading hierarchy using visually hidden text. */}
            <h2 className="font-serif text-5xl text-white sm:text-6xl lg:text-7xl leading-tight">
              <span className="sr-only">Premium Beauty Services in Diva, Thane - </span>
              <span aria-hidden="true" className="font-light">Signature</span> <span aria-hidden="true" className="text-primary italic">Services</span>
            </h2>
            {/* SEO Improvement: Added local keyword 'Diva' naturally into the paragraph for better local relevance. */}
            <p className="mt-6 max-w-2xl font-sans text-sm font-light text-secondary-text leading-relaxed mx-auto">
              Indulge in a curated selection of premium beauty treatments at our Diva salon, designed to revitalize your look and restore your inner radiance.
            </p>
          </motion.div>
        </div>
        
        {/* Services Grid - SEO Improvement: Converted to semantic <ul> list for AI parsers */}
        <motion.ul 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
        >
          {facilities.map((facility) => (
            <motion.li 
              key={facility.id} 
              variants={fadeUpVariant}
              className="group relative h-[450px] 2xl:h-[550px] w-full cursor-pointer overflow-hidden rounded-3xl bg-cards list-none"
            >
              {/* Image Container */}
              <div className="absolute inset-0 h-full w-full">
                {/* SEO Improvement: Added dynamic descriptive alt text for services to provide better context to search engines and screen readers. */}
                <Image 
                  src={facility.image}
                  alt={`Premium ${facility.title} beauty service at Muskan Beauty Parlour`}
                  fill
                  className="object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {/* Soft Luxury Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-70" />
              </div>
              
              {/* Elegant Info Placard */}
              <div className="absolute bottom-0 left-0 w-full p-8 md:p-10 flex flex-col justify-end h-full">
                <div className="transform transition-transform duration-500 ease-out group-hover:-translate-y-4">
                  <h3 className="font-serif text-3xl text-white sm:text-4xl">
                    {facility.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm font-light text-white/70 max-w-md opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    {facility.description}
                  </p>
                </div>
                
                {/* Soft Action Button */}
                <div className="absolute bottom-10 right-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary backdrop-blur-md transition-all duration-500 group-hover:bg-primary group-hover:text-background group-hover:scale-110 opacity-0 group-hover:opacity-100">
                  <ArrowRight size={20} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-1" />
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>

      </div>
    </section>
  );
}
