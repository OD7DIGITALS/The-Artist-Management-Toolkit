export default function Hero() {
  return (
    <>
      {/* Google Fonts import */}
      <link
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital,wght@0,400;1,400&family=Inter:wght@400;600&display=swap"
        rel="stylesheet"
      />

      <section
        className="relative py-20 md:py-32 px-6 bg-gradient-to-b from-gray-50 to-white"
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <div className="max-w-[1200px] mx-auto">
          {/* Headline Block */}
          <div className="text-center mb-12">
            <h1
              className="text-4xl md:text-[64px] leading-tight md:leading-[1.1] text-gray-900 mb-6 max-w-4xl mx-auto"
              style={{
                fontFamily: "Instrument Serif, serif",
                letterSpacing: "-0.02em",
              }}
            >
              The <em className="font-medium">Artist Management</em> Toolkit
            </h1>

            {/* Sub-headline */}
            <p className="text-base md:text-lg text-gray-600 mb-8 max-w-[60ch] mx-auto">
              100+ templates to manage artists' tours, recordings, marketing, money, and more.
            </p>

            {/* Pricing Display */}
            <div className="mb-8">
              <div className="flex items-center justify-center gap-4 mb-4">
                <span className="text-2xl text-gray-400 line-through">$297 USD</span>
                <span className="text-4xl md:text-5xl font-bold text-blue-600">$67</span>
              </div>
              <p className="text-gray-600 text-sm mb-6">Your artist management company in a box.</p>
            </div>

            {/* Primary CTA */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4">
              {/* Buy Now button */}
              <button
                className="px-8 py-4 rounded-2xl text-white font-semibold text-lg transition-all duration-150 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 bg-blue-600"
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* Visual Preview Section */}
          <div className="relative max-w-[1000px] mx-auto mt-16">
            <div className="relative">
              {/* Main Preview Container */}
              <div
                className="relative rounded-3xl border-2 border-gray-200 overflow-hidden bg-white p-8"
                style={{
                  boxShadow: "0 18px 30px rgba(0,0,0,0.12)",
                  height: "400px",
                }}
              >
                {/* Preview Header */}
                <div className="mb-6">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                    Sample Templates Preview
                  </h3>
                  <p className="text-sm text-gray-600">
                    Professional templates for every aspect of artist management
                  </p>
                </div>

                {/* Template Grid Preview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-64">
                  {/* Template Card 1 */}
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg mb-3 flex items-center justify-center">
                      <span className="text-blue-600 text-sm font-bold">📋</span>
                    </div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Tour Budget Template</h4>
                    <p className="text-xs text-gray-600">Comprehensive budget planning for tours</p>
                  </div>

                  {/* Template Card 2 */}
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                    <div className="w-8 h-8 bg-green-100 rounded-lg mb-3 flex items-center justify-center">
                      <span className="text-green-600 text-sm font-bold">📈</span>
                    </div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Marketing Plan</h4>
                    <p className="text-xs text-gray-600">Strategic marketing timeline and tactics</p>
                  </div>

                  {/* Template Card 3 */}
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg mb-3 flex items-center justify-center">
                      <span className="text-purple-600 text-sm font-bold">💰</span>
                    </div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Royalty Tracker</h4>
                    <p className="text-xs text-gray-600">Track and manage royalty payments</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}