"use client";

import { useState, useCallback } from "react";
import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Stats from "@/components/Stats";
import SystemScroll from "@/components/SystemScroll";
import RoomsBento from "@/components/RoomsBento";
import AppPreview from "@/components/AppPreview";
import VoiceDemo from "@/components/VoiceDemo";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  return (
    <>
      {!preloaderDone && (
        <Preloader onComplete={handlePreloaderComplete} />
      )}

      <div
        style={{
          opacity: preloaderDone ? 1 : 0,
          transition: "opacity 0.6s ease",
        }}
      >
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <Stats />
          <SystemScroll />
          <RoomsBento />
          <AppPreview />
          <VoiceDemo />
          <Testimonials />
          <Pricing />
          <CTABanner />
        </main>
        <Footer />
      </div>
    </>
  );
}
