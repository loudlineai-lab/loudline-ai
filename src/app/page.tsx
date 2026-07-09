import Cursor from "@/components/home/Cursor";
import Navbar from "@/components/home/Navbar";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import Services from "@/components/home/Services";
import Capabilities from "@/components/home/Capabilities";
import PhoneDemo from "@/components/PhoneDemo";
import Industries from "@/components/home/Industries";
import Testimonials from "@/components/home/Testimonials";
import ContactCTA from "@/components/home/ContactCTA";
import Footer from "@/components/home/Footer";

export default function Home() {
  return (
    <>
      <Cursor />

      <main className="relative min-h-screen w-full cursor-none bg-black text-white">
        <Navbar />

        <Hero />

        <HowItWorks />

        <Services />

        <Capabilities />

        <PhoneDemo />

        <Industries />

        <Testimonials />

        <ContactCTA />

        <Footer />
      </main>
    </>
  );
}