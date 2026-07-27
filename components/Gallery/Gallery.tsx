"use client";

import { galleryImages } from "@/data/gallery";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Gallery() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  
  // State for the Lightbox (Click to enlarge)
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    // @ts-ignore
    // eslint-disable-next-line
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [selectedImage]);

  return (
    <section id="gallery" className="relative bg-background py-24 2xl:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12 relative z-10">
        
        {/* Elegant Header & Controls */}
        <div className="mb-16 flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="mb-4 inline-block font-sans text-xs uppercase tracking-[0.3em] text-primary">
              Portfolio
            </span>
            <h2 className="font-serif text-5xl text-white sm:text-6xl">
              <span className="font-light">Our</span> <span className="text-primary italic">Gallery</span>
            </h2>
          </div>
          
          {/* Soft Navigation Buttons */}
          <div className="flex gap-4">
            <button 
              onClick={scrollPrev} 
              disabled={!canScrollPrev}
              aria-label="Previous gallery images"
              className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-cards text-white transition-all hover:border-primary hover:bg-primary hover:text-background hover:scale-105 disabled:opacity-30 disabled:hover:scale-100 disabled:hover:bg-cards disabled:hover:border-white/10 disabled:hover:text-white"
            >
              <ChevronLeft size={24} strokeWidth={1} />
            </button>
            <button 
              onClick={scrollNext} 
              disabled={!canScrollNext}
              aria-label="Next gallery images"
              className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-cards text-white transition-all hover:border-primary hover:bg-primary hover:text-background hover:scale-105 disabled:opacity-30 disabled:hover:scale-100 disabled:hover:bg-cards disabled:hover:border-white/10 disabled:hover:text-white"
            >
              <ChevronRight size={24} strokeWidth={1} />
            </button>
          </div>
        </div>

        {/* Embla Carousel Viewport */}
        <div className="overflow-hidden rounded-3xl" ref={emblaRef}>
          <div className="flex">
            {galleryImages.map((image) => (
              <div key={image.id} className="min-w-0 flex-[0_0_100%] pl-6 first:pl-0 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
                
                {/* Elegant Image Card */}
                <div 
                  role="button"
                  tabIndex={0}
                  aria-label="Enlarge image"
                  onClick={() => setSelectedImage(image.src)}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setSelectedImage(image.src); }}
                  className="group relative h-[400px] 2xl:h-[500px] w-full cursor-crosshair overflow-hidden rounded-3xl bg-cards focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Image 
                    src={image.src} 
                    alt={image.alt || "Muskan Beauty Parlour premium service gallery"}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Subtle Overlay */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  
                  {/* "Zoom" prompt */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 group-hover:opacity-100">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-background/50 text-white backdrop-blur-md">
                      <ZoomIn size={24} strokeWidth={1} />
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Elegant Lightbox Modal (Click to enlarge) */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Image Lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 p-4 backdrop-blur-xl sm:p-12"
          >
            {/* Close Button */}
            <button 
              aria-label="Close image modal"
              onClick={() => setSelectedImage(null)}
              className="absolute right-6 top-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-white/5 text-white transition-colors hover:bg-primary hover:text-background sm:right-12 sm:top-12"
            >
              <X size={24} strokeWidth={1.5} />
            </button>

            {/* Enlarged Image Frame */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()} // Prevents clicking the image from closing the modal
              className="relative h-[85vh] w-full max-w-6xl overflow-hidden rounded-2xl shadow-2xl"
            >
              <Image 
                src={selectedImage}
                alt="Enlarged gallery image of Muskan Beauty Parlour"
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
