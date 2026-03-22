import { Toaster } from "@/components/ui/sonner";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Portfolio from "./components/Portfolio";
import Services from "./components/Services";
import Stats from "./components/Stats";
import WhatsAppButton from "./components/WhatsAppButton";
import WhyUs from "./components/WhyUs";

export default function App() {
  return (
    <div
      className="min-h-screen font-poppins"
      style={{ backgroundColor: "oklch(0.07 0.018 270)" }}
    >
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <WhyUs />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "oklch(0.12 0.02 270)",
            border: "1px solid oklch(0.97 0.008 270 / 15%)",
            color: "oklch(0.97 0.008 270)",
          },
        }}
      />
    </div>
  );
}
