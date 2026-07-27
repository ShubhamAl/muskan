// SEO & Performance Optimization:
// Removed "use client" directive because this component is completely static (no React hooks, no state, no framer-motion).
// Converting this to a Server Component drastically reduces the JavaScript bundle size sent to the browser,
// improving TTI (Time to Interactive) and overall Core Web Vitals.
import { CONTACT_INFO, NAV_LINKS } from "@/lib/constants";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-background pt-24 pb-8 border-t border-white/5">
      {/* Subtle Glow Overlay */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_bottom,rgba(200,155,123,0.05),transparent_70%)] pointer-events-none" />

      <div className="mx-auto max-w-[1600px] px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-20">
          
          {/* 1. Brand Section */}
          <div className="flex flex-col items-start">
            <Link href="/" className="mb-6 flex items-center group">
              <div className="transition-transform duration-500 group-hover:scale-105">
                {/* SEO Improvement: Added descriptive alt text for the footer logo. 
                    (Note: Next.js applies loading="lazy" automatically when priority is false). */}
                <Image 
                  src="/logo.png" 
                  alt="Muskan Beauty Parlour Official Logo" 
                  width={160}
                  height={160}
                  className="object-contain h-20 w-auto"
                />
              </div>
            </Link>
            <p className="font-sans text-sm font-light leading-relaxed text-secondary-text mb-8 max-w-sm">
              Elevate your natural beauty. Premium treatments, expert artists, and a sanctuary designed for your ultimate relaxation.
            </p>
            
            {/* Elegant Social Blocks */}
            <div className="flex gap-3">
              {['IG', 'FB', 'X', 'YT'].map((social, idx) => (
                <Link 
                  key={idx} 
                  href="#" 
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-cards font-sans text-[10px] text-white transition-all duration-300 hover:border-primary hover:bg-primary hover:text-background"
                >
                  {social}
                </Link>
              ))}
            </div>
          </div>

          {/* 2. Quick Links */}
          <div>
            <h3 className="font-serif text-xl tracking-wide text-white mb-6 border-b border-primary/30 pb-3 inline-block">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-4">
              {NAV_LINKS.map(link => (
                <li key={link.label}>
                  <Link 
                    href={link.href} 
                    className="group flex items-center gap-3 font-sans text-sm font-light tracking-wide text-secondary-text transition-colors hover:text-white"
                  >
                    <ArrowRight size={14} className="text-primary opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1" />
                    <span className="transition-transform duration-300 group-hover:translate-x-1">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Contact Info */}
          <div>
            <h3 className="font-serif text-xl tracking-wide text-white mb-6 border-b border-primary/30 pb-3 inline-block">
              Contact Info
            </h3>
            <ul className="flex flex-col gap-5 font-sans text-sm font-light tracking-wide text-secondary-text">
              <li className="flex flex-col group cursor-default">
                <span className="text-primary text-[10px] uppercase tracking-[0.2em] mb-1 transition-colors group-hover:text-white">Location</span>
                <span className="transition-colors group-hover:text-white leading-relaxed">{CONTACT_INFO.address}</span>
              </li>
              <li className="flex flex-col group cursor-default">
                <span className="text-primary text-[10px] uppercase tracking-[0.2em] mb-1 transition-colors group-hover:text-white">Phone</span>
                <span className="transition-colors group-hover:text-white leading-relaxed">{CONTACT_INFO.phone}</span>
              </li>
              <li className="flex flex-col group cursor-default">
                <span className="text-primary text-[10px] uppercase tracking-[0.2em] mb-1 transition-colors group-hover:text-white">Email</span>
                <span className="transition-colors group-hover:text-white leading-relaxed">{CONTACT_INFO.email}</span>
              </li>
            </ul>
          </div>

          {/* 4. Newsletter */}
          <div>
            <h3 className="font-serif text-xl tracking-wide text-white mb-6 border-b border-primary/30 pb-3 inline-block">
              Join Our Newsletter
            </h3>
            <p className="font-sans text-xs font-light leading-relaxed tracking-wide text-secondary-text mb-6">
              Exclusive beauty tips, special offers, and event invitations sent directly to your inbox.
            </p>
            <form className="flex flex-col gap-4 relative group">
              {/* Elegant Input */}
              <input 
                type="email" 
                aria-label="Email Address for newsletter"
                placeholder="Email Address" 
                className="w-full bg-transparent border-b border-white/20 pb-3 pt-2 font-sans text-sm font-light text-white placeholder:text-white/30 focus:border-primary focus:outline-none transition-colors"
                required
              />
              {/* Elegant Button */}
              <button 
                type="submit"
                className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-primary/70 hover:text-primary transition-colors"
                aria-label="Subscribe"
              >
                <ArrowRight size={18} strokeWidth={1.5} />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-t border-white/5 pt-8">
          <p className="font-sans text-[10px] font-light uppercase tracking-[0.2em] text-secondary-text">
            &copy; {new Date().getFullYear()} MUSKAN BEAUTY PARLOUR. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 font-sans text-[10px] font-light uppercase tracking-[0.2em] text-secondary-text">
            <Link href="#" className="hover:text-white transition-colors hover:underline decoration-primary decoration-1 underline-offset-4">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors hover:underline decoration-primary decoration-1 underline-offset-4">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
