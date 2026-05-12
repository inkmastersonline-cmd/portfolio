import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Works from "@/components/sections/Works";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Pricing from "@/components/sections/Pricing";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Works />
      <About />
      <Services />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
