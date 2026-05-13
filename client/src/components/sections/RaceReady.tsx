export default function RaceReady() {
  return (
    <section
      id="race-ready"
      data-animate="fade-up"
      className="relative py-20 md:py-32 px-4 md:px-12 bg-black overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "client/src/assets/653354123266031.60eb1ef8865b9.jpg",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/50" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto text-center">
        <div className="space-y-8">
          <h2 className="text-5xl md:text-7xl font-black text-white leading-tight">
            RACE READY
          </h2>

          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
            Join the elite circle of drivers who demand perfection. Every
            component engineered for victory.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button className="f1-button px-8 py-4">JOIN THE TEAM</button>
            <button className="f1-button-outline px-8 py-4">LEARN MORE</button>
          </div>
        </div>
      </div>
    </section>
  );
}
