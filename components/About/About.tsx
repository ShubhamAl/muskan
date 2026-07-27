"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Sparkles, Heart } from "lucide-react";
import Link from "next/link";

export function About() {
  return (
    <section id="about" className="relative bg-background py-24 2xl:py-32">
      {/* Subtle Background Glow */}
      <div className="pointer-events-none absolute left-0 top-1/2 z-0 h-full w-full -translate-y-1/2 bg-[radial-gradient(ellipse_at_left,rgba(200,155,123,0.08),transparent_50%)]" />

      <div className="mx-auto max-w-[1600px] px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-24">
          
          {/* Left Side: Elegant Image Frame */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 lg:order-1"
          >
            {/* The Soft Frame */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/5 bg-secondary-background shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              <Image 
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop" 
                alt="Muskan Beauty Parlour Interior"
                fill
                className="object-cover transition-transform duration-1000 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>

            {/* Elegant Floating Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-8 -right-4 rounded-2xl border border-white/10 bg-cards/80 p-6 backdrop-blur-md shadow-xl sm:-right-8 flex flex-col items-center"
            >
              {/* SEO Improvement: Changed from an <h3> to a <p> element to avoid breaking the heading hierarchy. A date badge is not a structural heading. */}
              <p className="font-serif text-3xl text-primary sm:text-4xl italic">Est. 2010</p>
              <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-white/80 mt-1">
                A Decade of Elegance
              </p>
            </motion.div>
          </motion.div>

          {/* Right Side: Luxury Typography & Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.3 } }
            }}
            className="order-1 lg:order-2 flex flex-col"
          >
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
              <span className="mb-4 inline-block font-sans text-xs uppercase tracking-[0.3em] text-primary">
                About Our Salon
              </span>
              {/* SEO Improvement: Maintained visual text but added visually hidden Local SEO keywords for search engines. */}
              <h2 className="mb-8 font-serif text-5xl leading-[1.1] text-white sm:text-7xl">
                <span className="sr-only">Premier Women's Beauty Parlour in Diva, Thane - </span>
                <span aria-hidden="true" className="font-light">Elevating Your</span> <br aria-hidden="true" />
                <span aria-hidden="true" className="text-primary italic">Natural Beauty.</span>
              </h2>
            </motion.div>
            
            <motion.div 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              className="space-y-6 font-sans text-sm font-light leading-relaxed text-secondary-text"
            >
              <p className="border-l border-primary/50 pl-6">
                At Muskan Beauty Parlour, we believe that true beauty shines from within, and our luxury services are designed to enhance your unique glow. Since 2010, we have provided an exclusive sanctuary for premium hair, skin, and bridal treatments.
              </p>
              
              {/* Elegant Cards for Mission/Vision */}
              <div className="grid grid-cols-1 gap-6 pt-8 sm:grid-cols-2">
                <div className="group rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all duration-500 hover:border-primary/30 hover:bg-primary/5">
                  <Sparkles size={24} className="mb-4 text-primary opacity-70 transition-opacity group-hover:opacity-100" />
                  {/* SEO Improvement: Upgraded from H4 to H3 to maintain proper document outline structure following the H2 above. */}
                  <h3 className="mb-2 font-serif text-2xl text-white">
                    Our Mission
                  </h3>
                  <p className="font-sans text-xs leading-relaxed text-secondary-text">
                    To empower every client by delivering exceptional beauty services using the finest luxury products in a relaxing environment.
                  </p>
                </div>

                <div className="group rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all duration-500 hover:border-primary/30 hover:bg-primary/5">
                  <Heart size={24} className="mb-4 text-primary opacity-70 transition-opacity group-hover:opacity-100" />
                  {/* SEO Improvement: Upgraded from H4 to H3 to maintain proper document outline structure. */}
                  <h3 className="mb-2 font-serif text-2xl text-white">
                    Our Vision
                  </h3>
                  <p className="font-sans text-xs leading-relaxed text-secondary-text">
                    To remain the most trusted and sought-after luxury beauty destination for premium bridal and everyday transformations.
                  </p>
                </div>
              </div>

              {/* Elegant Button */}
              <div className="pt-10">
                <Link
                  href="#gallery"
                  className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-primary/10 border border-primary/30 px-8 py-4 transition-all duration-500 hover:bg-primary hover:border-primary"
                >
                  <div className="absolute inset-0 w-0 bg-gradient-to-r from-primary to-primary-hover transition-all duration-500 ease-out group-hover:w-full" />
                  {/* SEO Improvement: Added descriptive aria-label for accessibility and better link context. */}
                  <span aria-label="View our beauty parlour gallery" className="relative z-10 font-sans text-xs font-semibold uppercase tracking-widest text-primary transition-colors group-hover:text-background">
                    View Our Gallery
                  </span>
                  <ArrowRight aria-hidden="true" size={16} className="relative z-10 text-primary transition-all duration-300 group-hover:translate-x-1 group-hover:text-background" />
                </Link>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
