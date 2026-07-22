"use client";

import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const stats = [
  {
    id: 1,
    isRating: true,
    value: "4.9",
    label: "AVERAGE RATING",
    subLabel: "ON GOOGLE",
  },
  {
    id: 2,
    isCounter: true,
    value: 1774,
    suffix: "+",
    label: "HAPPY CLIENTS",
    subLabel: "AND COUNTING",
  },
  {
    id: 3,
    isCounter: true,
    value: 15,
    suffix: "+",
    label: "YEARS OF LUXURY",
    subLabel: "EXCELLENCE IN BEAUTY",
  },
  {
    id: 4,
    isStatic: true,
    value: "100%",
    label: "PREMIUM PRODUCTS",
    subLabel: "GUARANTEED QUALITY",
  },
];

export function Stats() {
  return (
    <section 
      id="stats" 
      className="relative z-20 w-full border-y border-white/5 bg-cards"
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-col lg:flex-row lg:divide-x lg:divide-white/5">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group flex flex-1 flex-col items-center justify-center p-8 text-center transition-all duration-500 hover:bg-white/5 lg:p-12"
          >
            {/* Rating Stars - Only shows for the Rating stat */}
            {stat.isRating && (
              <div className="mb-3 flex gap-1 text-primary/40 group-hover:text-primary transition-colors duration-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
            )}

            {/* Elegant Value */}
            <div className="font-serif text-5xl text-white group-hover:text-primary transition-colors duration-500 md:text-6xl font-light">
              {stat.isCounter ? (
                <AnimatedCounter end={stat.value as number} suffix={stat.suffix} />
              ) : (
                <span>{stat.value}</span>
              )}
            </div>

            {/* Clean Sans Labels */}
            <div className="mt-4 flex flex-col items-center gap-1">
              <span className="font-sans text-sm tracking-[0.2em] uppercase text-white/90 group-hover:text-primary transition-colors duration-500">
                {stat.label}
              </span>
              <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-secondary-text">
                {stat.subLabel}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
