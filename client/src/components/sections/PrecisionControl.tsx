export default function PrecisionControl() {
  return (
    <section
      id="precision"
      data-animate="slide-left"
      className="relative py-20 md:py-32 px-4 md:px-12 bg-black"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <p className="text-xs md:text-sm font-semibold text-red-500 uppercase tracking-widest mb-4">
                01 — COCKPIT CENTER
              </p>
              <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
                PRECISION CONTROL
              </h2>
            </div>

            <p className="text-gray-400 text-base leading-relaxed">
              Every setting of your fingertips. The new reality USFC-smart features over 30 rotary dials and configurable buttons, engineered from racing-validated materials. Customize every setting with intuitive, tactile control.
            </p>

            <button className="f1-button-outline">
              EXPLORE DETAILS →
            </button>
          </div>

          {/* Right Image */}
          <div className="relative f1-image-container rounded-lg overflow-hidden">
            <div
              className="w-full h-96 md:h-full bg-cover bg-center rounded-lg"
              style={{
                backgroundImage:
                  "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663447913485/c4Cf6Q8LVNWpcXAeLrk3Vh/f1-cockpit-precision-QvdbgceunyrG6xBGuL7WDS.webp')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-lg" />
          </div>
        </div>

        {/* Red Divider */}
        <div className="absolute left-0 md:left-1/2 top-0 w-1 h-32 bg-red-600 transform md:-translate-x-1/2 f1-glow" />
      </div>
    </section>
  );
}
