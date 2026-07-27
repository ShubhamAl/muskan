"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  message: z.string().min(10, "Message must be at least 10 characters")
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = async (data: ContactFormValues) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Form data:", data);
    toast.success("Thank you for your inquiry. We will contact you shortly.", {
      style: {
        background: '#181818',
        color: '#fff',
        border: '1px solid rgba(255,255,255,0.1)'
      }
    });
    reset();
  };

  return (
    <section id="contact" className="relative bg-secondary-background py-24 2xl:py-32">
      <div className="mx-auto max-w-[1000px] px-6 md:px-12 relative z-10">
        
        {/* Elegant Section Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <span className="mb-4 inline-block font-sans text-xs uppercase tracking-[0.3em] text-primary">
            Book Appointment
          </span>
          <h2 className="font-serif text-5xl text-white sm:text-6xl">
            <span className="font-light">Get In</span> <span className="text-primary italic">Touch</span>
          </h2>
          <p className="mt-6 max-w-xl font-sans text-sm font-light text-secondary-text leading-relaxed mx-auto">
            Ready for your transformation? Fill out the form below to request an appointment or consultation.
          </p>
        </div>

        {/* Elegant Form Container */}
        <motion.form 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          onSubmit={handleSubmit(onSubmit)} 
          className="relative space-y-8 rounded-3xl border border-white/5 bg-cards p-8 shadow-2xl md:p-12 lg:p-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Name Input */}
            <div className="space-y-3 relative group">
              <label htmlFor="name" className="block font-sans text-[10px] uppercase tracking-widest text-primary/70 transition-colors group-focus-within:text-primary">
                Full Name
              </label>
              <input 
                {...register("name")}
                id="name"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
                className="w-full bg-transparent border-b border-white/10 pb-3 pt-1 font-sans text-sm font-light text-white placeholder:text-white/20 focus:border-primary focus:outline-none transition-colors"
                placeholder="Jane Doe"
              />
              {errors.name && <p id="name-error" role="alert" className="absolute -bottom-5 font-sans text-[10px] text-red-400">{errors.name.message}</p>}
            </div>

            {/* Phone Input */}
            <div className="space-y-3 relative group">
              <label htmlFor="phone" className="block font-sans text-[10px] uppercase tracking-widest text-primary/70 transition-colors group-focus-within:text-primary">
                Phone Number
              </label>
              <input 
                {...register("phone")}
                id="phone"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                className="w-full bg-transparent border-b border-white/10 pb-3 pt-1 font-sans text-sm font-light text-white placeholder:text-white/20 focus:border-primary focus:outline-none transition-colors"
                placeholder="+1 (555) 000-0000"
              />
              {errors.phone && <p id="phone-error" role="alert" className="absolute -bottom-5 font-sans text-[10px] text-red-400">{errors.phone.message}</p>}
            </div>
          </div>

          {/* Email Input */}
          <div className="space-y-3 pt-4 relative group">
            <label htmlFor="email" className="block font-sans text-[10px] uppercase tracking-widest text-primary/70 transition-colors group-focus-within:text-primary">
              Email Address
            </label>
            <input 
              {...register("email")}
              id="email"
              type="email"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="w-full bg-transparent border-b border-white/10 pb-3 pt-1 font-sans text-sm font-light text-white placeholder:text-white/20 focus:border-primary focus:outline-none transition-colors"
              placeholder="jane@example.com"
            />
            {errors.email && <p id="email-error" role="alert" className="absolute -bottom-5 font-sans text-[10px] text-red-400">{errors.email.message}</p>}
          </div>

          {/* Message Input */}
          <div className="space-y-3 pt-4 relative group">
            <label htmlFor="message" className="block font-sans text-[10px] uppercase tracking-widest text-primary/70 transition-colors group-focus-within:text-primary">
              Your Message
            </label>
            <textarea 
              {...register("message")}
              id="message"
              rows={4}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
              className="w-full resize-none bg-transparent border-b border-white/10 pb-3 pt-1 font-sans text-sm font-light text-white placeholder:text-white/20 focus:border-primary focus:outline-none transition-colors"
              placeholder="Tell us about the services you're interested in..."
            />
            {errors.message && <p id="message-error" role="alert" className="absolute -bottom-5 font-sans text-[10px] text-red-400">{errors.message.message}</p>}
          </div>

          {/* Elegant Submit Button */}
          <div className="pt-10 flex justify-center">
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="group relative flex w-full max-w-sm items-center justify-center overflow-hidden rounded-full bg-primary/10 border border-primary/30 px-8 py-4 transition-all duration-500 hover:bg-primary hover:border-primary disabled:opacity-50 disabled:hover:bg-primary/10 disabled:hover:border-primary/30"
            >
              <div className="absolute inset-0 w-0 bg-gradient-to-r from-primary to-primary-hover transition-all duration-500 ease-out group-hover:w-full" />
              <span className="relative z-10 font-sans text-xs font-semibold uppercase tracking-widest text-primary transition-colors group-hover:text-background flex items-center gap-3">
                {isSubmitting ? "Sending..." : "Submit Inquiry"}
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </button>
          </div>
        </motion.form>

      </div>
    </section>
  );
}
