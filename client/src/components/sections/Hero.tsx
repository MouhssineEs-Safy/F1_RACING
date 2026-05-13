import { useEffect, useRef } from "react";
import gsap from "gsap";
import Back_F1 from "client/src/assets/Back_F1.mp4";

export default function Hero() {
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Subtle parallax on hero image
    const handleMouseMove = (e: MouseEvent) => {
      if (!imageRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;

      gsap.to(imageRef.current, {
        x,
        y,
        duration: 0.5,
        overwrite: "auto",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden pt-16">
      {/* Background Image */}
      <div
        ref={imageRef}
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "client/src/assets/Back_F1.mp4",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-center items-start px-4 md:px-12 max-w-7xl mx-auto">
        {/* Technical Specs */}
        <div className="mb-12 space-y-4">
          <p
            data-hero-subtitle
            className="text-xs md:text-sm font-semibold text-red-500 uppercase tracking-widest"
          >
            RACE READY
          </p>
          <p className="text-xs md:text-sm text-gray-400 uppercase tracking-wider">
            CARBON FIBER MONOCOQUE
          </p>
        </div>

        {/* Main Title */}
        <h1
          data-hero-title
          className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-tight max-w-2xl"
        >
          LAS VEGAS GP
        </h1>

        {/* Stats */}
        <div className="flex gap-8 md:gap-16 mb-12">
          <div>
            <p className="text-2xl md:text-3xl font-bold text-red-500">01</p>
            <p className="text-xs text-gray-400 uppercase tracking-wider mt-2">
              Position
            </p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-bold text-red-500">18</p>
            <p className="text-xs text-gray-400 uppercase tracking-wider mt-2">
              Laps
            </p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-bold text-red-500">43</p>
            <p className="text-xs text-gray-400 uppercase tracking-wider mt-2">
              Points
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <button data-hero-button className="f1-button px-8 py-4">
          EXPLORE DETAILS
        </button>

        {/* Right Side Info */}
        <div className="absolute bottom-12 right-4 md:right-12 text-right">
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">
            TOP SPEED: 372 KM/H
          </p>
          <p className="text-xs text-gray-400 uppercase tracking-wider">
            0-100 KM/H: 2.6 SECONDS
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-red-500 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-red-500 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
