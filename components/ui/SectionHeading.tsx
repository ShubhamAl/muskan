"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { fadeUpVariant } from "@/lib/animations";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center" | "right";
}

export function SectionHeading({ title, subtitle, className, align = "center" }: SectionHeadingProps) {
  return (
    <motion.div 
      variants={fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "text-center",
        align === "right" && "text-right",
        className
      )}
    >
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bebas text-white mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      <div className={cn(
        "h-1 w-24 bg-primary mt-6",
        align === "center" && "mx-auto",
        align === "right" && "ml-auto"
      )} />
    </motion.div>
  );
}
