import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import CommandsSection from "@/components/CommandsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import StarField from "@/components/StarField";
import ScrollAnimation from "@/components/ScrollAnimation";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <main
      style={{
        background: "#050508",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      {/*
       * Layer order (z-index):
       *   0  — #050508 body background
       *   1  — StarField canvas (fixed, subtle)
       *   1  — ScrollAnimation canvas (fixed, main animation)
       *   2  — ScrollAnimation vignette overlay (fixed)
       *   3  — All page sections (scroll normally)
       *  50  — Navbar
       * 200  — Loading screen (inside ScrollAnimation, shown only while loading)
       */}

      {/* Persistent star field — always visible, very subtle */}
      <StarField />

      {/* Lenis smooth scroll */}
      <SmoothScroll />

      {/* Global scroll-driven frame animation — fixed behind everything */}
      <ScrollAnimation />

      {/* Navigation */}
      <Navbar />

      {/*
       * ── ANIMATION ZONE (z:3, semi-transparent backgrounds) ──────────────
       * These three sections scroll over the fixed animation canvas.
       * Their backgrounds are rgba so the animation bleeds through.
       *
       * Combined scroll distance:
       *   Hero        300vh  (tall spacer, sticky copy)
       *   Stats        ~80px section
       *   Features    ~900px section
       *   HowItWorks  ~900px section
       * Total ≈ 300vh + ~1800px  →  animation completes well into HowItWorks
       */}
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <HowItWorksSection />
      <CommandsSection />

      {/*
       * ── SOLID SECTIONS (z:3, opaque backgrounds) ─────────────────────────
       * CTA and Footer sit after the animation zone — solid background.
       */}
      <div style={{ position: "relative", zIndex: 3, background: "#050508" }}>
        <CTASection />
        <Footer />
      </div>
    </main>
  );
}
