"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/constants";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Soft glass scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 z-50 w-full transition-all duration-500",
          isScrolled 
            ? "bg-background/80 backdrop-blur-md border-b border-white/5 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.1)]" 
            : "bg-transparent py-6"
        )}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-12">
          
          {/* LOGO SECTION */}
          <Link href="/" className="relative z-[60] flex items-center gap-4 group">
            <div className="relative h-12 w-12 sm:h-16 sm:w-16 transition-transform duration-500 group-hover:scale-105">
              <Image 
                src="/logo.png" 
                alt="Muskan Beauty Parlour" 
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="hidden flex-col justify-center sm:flex">
              <span className="font-serif text-2xl tracking-wide text-primary leading-none transition-colors duration-300">
                MUSKAN
              </span>
              <span className="font-sans text-[10px] tracking-[0.2em] text-white/80 leading-none mt-1 uppercase">
                Beauty Parlour
              </span>
            </div>
          </Link>

          {/* CENTER NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="group relative font-sans text-sm tracking-widest uppercase text-white/90 transition-colors hover:text-primary"
              >
                {link.label}
                <span className="absolute -bottom-2 left-1/2 h-[1px] w-0 bg-primary transition-all duration-300 group-hover:w-full group-hover:-translate-x-1/2" />
              </Link>
            ))}
          </nav>

          {/* RIGHT CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <Link 
              href="#contact" 
              className="group relative overflow-hidden rounded-full bg-primary/10 border border-primary/30 px-8 py-3 transition-all duration-500 hover:bg-primary hover:border-primary hover:shadow-[0_0_20px_rgba(200,155,123,0.3)]"
            >
              <div className="absolute inset-0 w-0 bg-gradient-to-r from-primary to-primary-hover transition-all duration-500 ease-out group-hover:w-full" />
              <span className="relative z-10 flex items-center gap-2 font-sans text-xs font-semibold tracking-widest text-primary transition-colors group-hover:text-background uppercase">
                Book Appointment
              </span>
            </Link>
          </div>

          {/* MOBILE MENU TOGGLE */}
          <button
            className="relative z-[60] text-white lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <motion.div animate={{ rotate: mobileMenuOpen ? 90 : 0 }} transition={{ duration: 0.3, ease: "easeInOut" }}>
              {mobileMenuOpen ? <X size={32} className="text-primary" /> : <Menu size={32} className="text-white hover:text-primary transition-colors" />}
            </motion.div>
          </button>
        </div>
      </header>

      {/* MOBILE TAKEOVER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(16px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-background/95 px-6 pt-32 pb-12"
          >
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.1, ease: "easeOut" }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="group flex items-center justify-between border-b border-white/5 py-5"
                  >
                    <span className="font-serif text-3xl tracking-wide text-white transition-colors group-hover:text-primary">
                      {link.label}
                    </span>
                    <ChevronRight size={24} className="text-primary opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-2" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-auto flex flex-col gap-4"
            >
              <Link 
                href="#contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-hover py-4 font-sans text-sm font-semibold uppercase tracking-widest text-background shadow-[0_0_20px_rgba(200,155,123,0.3)]"
              >
                Book Appointment
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
