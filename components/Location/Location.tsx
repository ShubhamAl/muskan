"use client";

import { CONTACT_INFO } from "@/lib/constants";
import { MapPin, Clock, Phone } from "lucide-react";
import { motion, Variants } from "framer-motion";

// Elegant Animation Variants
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
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
  },
};

export function Location() {
  return (
    <section className="relative bg-background py-24 2xl:py-32 overflow-hidden border-t border-white/5">
      {/* Soft Glow Background */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,rgba(200,155,123,0.08),transparent_50%)]" />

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
              Visit Us
            </span>
            {/* SEO Improvement: Added targeted local keyword for search engines in a visually hidden block. */}
            <h2 className="font-serif text-5xl text-white sm:text-6xl lg:text-7xl leading-tight">
              <span className="sr-only">Visit Our Beauty Parlour in Diva, Thane - </span>
              <span aria-hidden="true" className="font-light">Our</span> <span aria-hidden="true" className="text-primary italic">Sanctuary</span>
            </h2>
            {/* SEO Improvement: Added natural inclusion of 'luxury beauty parlour' and location context for better search relevance. */}
            <p className="mt-6 max-w-2xl font-sans text-sm font-light text-secondary-text leading-relaxed mx-auto">
              Step into a world of elegance and relaxation. We invite you to experience our luxury beauty parlour in Diva, Thane in person.
            </p>
          </motion.div>
        </div>

        {/* Info Grid - SEO Improvement: Wrapped in Microdata for BeautySalon so AI recognizes the entity context */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          itemScope 
          itemType="https://schema.org/BeautySalon"
        >
          {/* SEO Improvement: Hidden Name property for Microdata */}
          <meta itemProp="name" content="Muskan Beauty Parlour" />
          {/* Location Card */}
          <motion.div variants={fadeUpVariant}>
            <div className="group flex h-full flex-col items-center justify-center rounded-3xl border border-white/5 bg-cards p-10 text-center transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:bg-white/[0.02]">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform duration-500 group-hover:scale-110">
                <MapPin size={24} strokeWidth={1.5} />
              </div>
              <h3 className="mb-3 font-serif text-2xl text-white">
                Location
              </h3>
              {/* SEO Improvement: Added itemProp="address" and itemScope for PostalAddress. */}
              <address 
                itemProp="address" 
                itemScope 
                itemType="https://schema.org/PostalAddress" 
                className="font-sans text-sm font-light leading-relaxed text-secondary-text not-italic"
              >
                <span itemProp="streetAddress">{CONTACT_INFO.address}</span>
              </address>
            </div>
          </motion.div>

          {/* Hours Card */}
          <motion.div variants={fadeUpVariant}>
            <div className="group flex h-full flex-col items-center justify-center rounded-3xl border border-white/5 bg-cards p-10 text-center transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:bg-white/[0.02]">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform duration-500 group-hover:scale-110">
                <Clock size={24} strokeWidth={1.5} />
              </div>
              <h3 className="mb-3 font-serif text-2xl text-white">
                Opening Hours
              </h3>
              <p className="font-sans text-sm font-light leading-relaxed text-secondary-text">
                Mon-Sat: 10:00 AM - 8:00 PM<br/>
                Sun: 11:00 AM - 6:00 PM
              </p>
            </div>
          </motion.div>

          {/* Contact Card */}
          <motion.div variants={fadeUpVariant}>
            <div className="group flex h-full flex-col items-center justify-center rounded-3xl border border-white/5 bg-cards p-10 text-center transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:bg-white/[0.02]">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform duration-500 group-hover:scale-110">
                <Phone size={24} strokeWidth={1.5} />
              </div>
              <h3 className="mb-3 font-serif text-2xl text-white">
                Contact
              </h3>
              {/* SEO Improvement: Added telephone and email itemProps. */}
              <address className="font-sans text-sm font-light leading-relaxed text-secondary-text not-italic">
                <a href={`tel:${CONTACT_INFO.phone}`} itemProp="telephone" className="hover:text-primary transition-colors" aria-label={`Call us at ${CONTACT_INFO.phone}`}>{CONTACT_INFO.phone}</a><br/>
                <a href={`mailto:${CONTACT_INFO.email}`} itemProp="email" className="hover:text-primary transition-colors" aria-label={`Email us at ${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
              </address>
            </div>
          </motion.div>
        </motion.div>

        {/* Elegant Map Container */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-16 h-[400px] 2xl:h-[500px] w-full overflow-hidden rounded-3xl border border-white/5 shadow-2xl"
        >
          {/* Subtle Overlay to blend the map slightly */}
          <div className="pointer-events-none absolute inset-0 z-10 bg-background/20" />

          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.2528000654!2d-74.1444874443916!3d40.69763123335532!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Location"
            className="h-full w-full object-cover transition-opacity duration-700 hover:opacity-90 grayscale-[30%] opacity-80"
          />
        </motion.div>
      </div>
    </section>
  );
}
