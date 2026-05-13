export default function StreetCircuit() {
  return (
    <section
      id="street-circuit"
      data-animate="slide-right"
      className="relative py-20 md:py-32 px-4 md:px-12 bg-black"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="relative order-2 md:order-1 f1-image-container rounded-lg overflow-hidden">
            <div
              className="w-full h-96 md:h-full bg-cover bg-center rounded-lg"
              style={{
                backgroundImage:
                  "client/src/assets/653354123266031.60eb1ef8865b9.jpg",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent rounded-lg" />
          </div>

          {/* Right Content */}
          <div className="space-y-8 order-1 md:order-2">
            <div>
              <p className="text-xs md:text-sm font-semibold text-red-500 uppercase tracking-widest mb-4">
                02 — NIGHT RACING
              </p>
              <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
                STREET CIRCUIT DOMINANCE
              </h2>
            </div>

            <p className="text-gray-400 text-base leading-relaxed">
              Master the unforgiving barriers of the world's most iconic street
              circuits. Advanced aerodynamics, low-rider racing conditions, and
              precision handling combine to create a vehicle built for urban
              speed and control.
            </p>

            <button className="f1-button-outline">EXPLORE DETAILS →</button>
          </div>
        </div>

        {/* Red Divider */}
        <div className="absolute right-0 md:right-1/2 top-0 w-1 h-32 bg-red-600 transform md:translate-x-1/2 f1-glow" />
      </div>
    </section>
  );
}
