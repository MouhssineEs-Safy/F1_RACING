import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/Header";
import Hero from "@/components/sections/Hero";
import PrecisionControl from "@/components/sections/PrecisionControl";
import StreetCircuit from "@/components/sections/StreetCircuit";
import SubSecondStops from "@/components/sections/SubSecondStops";
import RaceReady from "@/components/sections/RaceReady";
import Footer from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

/**
 * F1 Landing Page - Premium Dark Motorsport Aesthetic
 * 
 * Design Philosophy: High-Tech Luxury Minimalism
 * - Dark dominance with strategic red accents
 * - Precision typography and layered depth through motion
 * - Asymmetric grid system with GSAP scroll animations
 * - Vertical staggered timeline with red divider connecting sections
 */
export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate sections on scroll
    const sections = document.querySelectorAll("[data-animate]");
    
    sections.forEach((section) => {
      const animationType = section.getAttribute("data-animate");
      
      if (animationType === "slide-left") {
        gsap.fromTo(
          section,
          { x: -100, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "top 50%",
              scrub: 1,
              markers: false,
            },
          }
        );
      } else if (animationType === "slide-right") {
        gsap.fromTo(
          section,
          { x: 100, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "top 50%",
              scrub: 1,
              markers: false,
            },
          }
        );
      } else if (animationType === "fade-up") {
        gsap.fromTo(
          section,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              end: "top 60%",
              scrub: 1,
              markers: false,
            },
          }
        );
      }
    });

    // Animate hero on load
    const heroTitle = document.querySelector("[data-hero-title]");
    const heroSubtitle = document.querySelector("[data-hero-subtitle]");
    const heroButton = document.querySelector("[data-hero-button]");

    if (heroTitle) {
      gsap.fromTo(
        heroTitle,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.2 }
      );
    }
    if (heroSubtitle) {
      gsap.fromTo(
        heroSubtitle,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.4 }
      );
    }
    if (heroButton) {
      gsap.fromTo(
        heroButton,
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, delay: 0.6 }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-black text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <PrecisionControl />
        <StreetCircuit />
        <SubSecondStops />
        <RaceReady />
      </main>
      <Footer />
    </div>
  );
}
