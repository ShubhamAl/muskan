"use client";

import { trainers } from "@/data/trainers";
import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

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

export function Trainers() {
  return (
    <section id="trainers" className="relative bg-secondary-background py-24 2xl:py-32">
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
              The Creators
            </span>
            <h2 className="font-serif text-5xl text-white sm:text-6xl lg:text-7xl leading-tight">
              <span className="font-light">Meet Our</span> <span className="text-primary italic">Artists</span>
            </h2>
            <p className="mt-6 max-w-2xl font-sans text-sm font-light text-secondary-text leading-relaxed mx-auto">
              A curated team of internationally certified beauty experts, dedicated to perfecting your unique look.
            </p>
          </motion.div>
        </div>
        
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10"
        >
          {trainers.map((trainer) => (
            <motion.div key={trainer.id} variants={fadeUpVariant}>
              
              {/* Elegant Artist Card */}
              <div className="group relative flex h-full flex-col">
                
                {/* Image Container with Soft Arch */}
                <div className="relative h-80 md:h-[400px] w-full overflow-hidden rounded-t-[100px] rounded-b-3xl border border-white/5 bg-cards">
                  <Image 
                    src={trainer.image}
                    alt={trainer.name}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  
                  {/* Soft Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                  
                  {/* Elegant Social Actions */}
                  <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-3 translate-y-8 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <Link 
                      href={trainer.social.instagram} 
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-background/80 font-sans text-[10px] text-white backdrop-blur-md transition-colors hover:bg-primary hover:text-background"
                    >
                      IG
                    </Link>
                    <Link 
                      href={trainer.social.twitter} 
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-background/80 font-sans text-[10px] text-white backdrop-blur-md transition-colors hover:bg-primary hover:text-background"
                    >
                      X
                    </Link>
                  </div>
                </div>
                
                {/* Text Container */}
                <div className="flex flex-col items-center pt-6 text-center">
                  <h3 className="mb-2 font-serif text-2xl text-white">
                    {trainer.name}
                  </h3>
                  <p className="mb-4 font-sans text-xs uppercase tracking-[0.2em] text-primary">
                    {trainer.specialization}
                  </p>
                  
                  {/* Divider line & experience */}
                  <div className="mt-2 w-12 border-t border-white/10 pt-4">
                    <p className="font-sans text-[10px] font-light uppercase tracking-widest text-secondary-text">
                      {trainer.experience} Experience
                    </p>
                  </div>
                </div>
                
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
