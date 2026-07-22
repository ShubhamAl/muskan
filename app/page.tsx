import { Navbar } from "@/components/Navbar/Navbar";
import { Hero } from "@/components/Hero/Hero";
import { Stats } from "@/components/Stats/Stats";
import { About } from "@/components/About/About";
import { WhyChooseUs } from "@/components/WhyChooseUs/WhyChooseUs";
import { Facilities } from "@/components/Facilities/Facilities";
import { MembershipPlans } from "@/components/MembershipPlans/MembershipPlans";
import { SpecialOffer } from "@/components/SpecialOffer/SpecialOffer";
import { Trainers } from "@/components/Trainers/Trainers";
import { Gallery } from "@/components/Gallery/Gallery";
import { Testimonials } from "@/components/Testimonials/Testimonials";
import { FAQ } from "@/components/FAQ/FAQ";
import { Location } from "@/components/Location/Location";
import { Contact } from "@/components/Contact/Contact";
import { Footer } from "@/components/Footer/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp/FloatingWhatsApp";
import { BackToTop } from "@/components/BackToTop/BackToTop";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Hero />
        <Stats />
        <About />
        <WhyChooseUs />
        <Facilities />
        <MembershipPlans />
        <SpecialOffer />
        <Trainers />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Location />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <BackToTop />
    </>
  );
}
