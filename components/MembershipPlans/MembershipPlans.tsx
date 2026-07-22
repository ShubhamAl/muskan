"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { Check } from "lucide-react";
import { plans } from "@/data/plans";

// Elegant Animation Variants
const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export function MembershipPlans() {
  return (
    <section id="plans" className="relative bg-background py-24 2xl:py-32">
      {/* Soft Glow Background */}
      <div className="pointer-events-none absolute left-1/2 top-0 z-0 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[150px]" />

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
              Exclusive Offers
            </span>
            <h2 className="font-serif text-5xl text-white sm:text-6xl lg:text-7xl leading-tight">
              <span className="font-light">Salon</span> <span className="text-primary italic">Packages</span>
            </h2>
            <p className="mt-6 max-w-2xl font-sans text-sm font-light text-secondary-text leading-relaxed mx-auto">
              Curated experiences combining our most popular treatments for the ultimate pampering session.
            </p>
          </motion.div>
        </div>

        {/* Packages Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 gap-8 md:gap-10 lg:grid-cols-3 lg:items-center"
        >
          {plans.map((plan, index) => (
            <motion.div key={index} variants={cardVariant} className="h-full">
              <div 
                className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border p-10 transition-all duration-500 hover:-translate-y-2 ${
                  plan.recommended 
                    ? "border-primary/50 bg-cards shadow-[0_20px_50px_rgba(200,155,123,0.15)] z-10 lg:scale-105" 
                    : "border-white/5 bg-cards shadow-xl hover:border-primary/30"
                }`}
              >
                {/* Glow effect for recommended */}
                {plan.recommended && (
                  <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-50" />
                )}

                {/* Top Section: Name */}
                <div className="relative z-10 flex flex-col items-center text-center">
                  <h3 className="font-serif text-3xl text-white">
                    {plan.name}
                  </h3>
                  <div className="mt-4 h-[1px] w-16 bg-primary/50" />
                </div>

                {/* Middle Section: Pricing & Features */}
                <div className="relative z-10 my-10 flex flex-col items-center">
                  <div className="flex items-start justify-center gap-1">
                    <span className="mt-2 font-sans text-xl text-primary">$</span>
                    <span className="font-serif text-6xl text-white group-hover:text-primary transition-colors duration-500">
                      {plan.price}
                    </span>
                  </div>

                  <ul className="mt-10 flex w-full flex-col gap-4">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check size={18} className="mt-0.5 shrink-0 text-primary" />
                        <span className="font-sans text-sm font-light text-secondary-text">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Section: Action Button */}
                <div className="relative z-10 mt-auto">
                  <Link
                    href="#contact"
                    className={`flex w-full items-center justify-center gap-2 rounded-full py-4 font-sans text-xs font-semibold uppercase tracking-widest transition-all duration-500 ${
                      plan.recommended
                        ? "bg-primary text-background hover:shadow-[0_0_20px_rgba(200,155,123,0.4)]"
                        : "border border-white/20 bg-transparent text-white hover:border-primary hover:bg-primary/5 hover:text-primary"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>

              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
