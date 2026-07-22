"use client";

import { motion, Variants } from "framer-motion";
import { Users, Crown, Sparkles, Shield, Heart, Star } from "lucide-react";

// Animation Variants
const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
  },
};

const reasons = [
  {
    title: "Certified Experts",
    description: "Our artists are internationally trained to deliver flawless bridal and party makeup.",
    icon: <Users size={32} strokeWidth={1} />
  },
  {
    title: "Luxury Products",
    description: "We exclusively use high-end, dermatologist-approved brands for all treatments.",
    icon: <Crown size={32} strokeWidth={1} />
  },
  {
    title: "Latest Techniques",
    description: "From HD airbrushing to advanced skin care, we bring the latest beauty trends to you.",
    icon: <Sparkles size={32} strokeWidth={1} />
  },
  {
    title: "100% Hygiene",
    description: "Strict sanitization protocols ensure a safe, clean, and healthy environment.",
    icon: <Shield size={32} strokeWidth={1} />
  },
  {
    title: "Affordable Luxury",
    description: "Experience premium, celebrity-level treatments at accessible price points.",
    icon: <Heart size={32} strokeWidth={1} />
  },
  {
    title: "Premium Experience",
    description: "Every visit is designed as a relaxing getaway from your busy schedule.",
    icon: <Star size={32} strokeWidth={1} />
  }
];

export function WhyChooseUs() {
  return (
    <section className="relative bg-secondary-background py-24 2xl:py-32 overflow-hidden">
      {/* Background Soft Glows */}
      <div className="pointer-events-none absolute -right-40 top-40 z-0 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-40 z-0 h-[400px] w-[400px] rounded-full bg-primary/5 blur-[100px]" />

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
              The Muskan Experience
            </span>
            <h2 className="font-serif text-5xl text-white sm:text-6xl lg:text-7xl leading-tight">
              <span className="font-light">Why Choose</span> <span className="text-primary italic">Us</span>
            </h2>
            <p className="mt-6 max-w-2xl font-sans text-sm font-light text-secondary-text leading-relaxed mx-auto">
              We redefine luxury beauty by combining exceptional skill with the world's finest products, offering you an unparalleled salon experience.
            </p>
          </motion.div>
        </div>
        
        {/* Features Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {reasons.map((reason, index) => (
            <motion.div key={index} variants={fadeUpVariant}>
              {/* Elegant Card Component */}
              <div className="group relative flex h-full flex-col rounded-3xl border border-white/5 bg-cards p-8 transition-all duration-500 hover:bg-white/[0.03] hover:border-primary/20 hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)] hover:-translate-y-2 overflow-hidden">
                
                {/* Soft Icon Box */}
                <div className="mb-6 inline-flex w-fit rounded-2xl bg-primary/10 p-4 text-primary transition-transform duration-500 group-hover:scale-110">
                  {reason.icon}
                </div>
                
                {/* Card Content */}
                <h3 className="mb-3 font-serif text-2xl text-white transition-colors duration-300">
                  {reason.title}
                </h3>
                <p className="font-sans text-sm font-light leading-relaxed text-secondary-text">
                  {reason.description}
                </p>

                {/* Decorative Subtle Number */}
                <div className="absolute right-6 top-8 font-serif text-6xl text-white/5 transition-colors duration-500 group-hover:text-primary/10 select-none pointer-events-none">
                  0{index + 1}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
} 
