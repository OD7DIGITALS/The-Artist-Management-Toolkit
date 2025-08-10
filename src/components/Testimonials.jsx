import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Toolkit delivered — very useful! These templates have saved me hundreds of hours and helped me scale my management company from 2 artists to 15 in just one year.",
      author: "Sarah Martinez",
      role: "Founder, Harmony Management",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5a1?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
      quote: "Cuts so much work for me! The financial templates alone have revolutionized how I track royalties and manage budgets. Professional, comprehensive, and incredibly well-designed.",
      author: "Marcus Johnson",
      role: "Artist Manager & Producer",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
    }
  ];

  return (
    <>
      {/* Google Fonts import */}
      <link
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:wght@400;500&family=Inter:wght@400;600&display=swap"
        rel="stylesheet"
      />

      <section className="py-16 md:py-24 px-6 bg-white">
        <div className="max-w-[1200px] mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
              style={{ fontFamily: "Instrument Serif, serif" }}
            >
              Trusted by <em className="font-medium">music professionals</em>
            </h2>
            <p
              className="text-base md:text-lg text-gray-600"
              style={{ fontFamily: "Inter, system-ui, sans-serif" }}
            >
              See what industry professionals are saying about our toolkit
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-8 md:p-10 border border-gray-200 hover:shadow-lg transition-shadow duration-300"
              >
                {/* Star Rating */}
                <div
                  className="flex items-center gap-1 mb-6"
                  role="img"
                  aria-label={`${testimonial.rating} out of 5 star rating`}
                >
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote
                  className="text-lg md:text-xl leading-relaxed text-gray-800 mb-6"
                  style={{ fontFamily: "Instrument Serif, serif" }}
                >
                  "{testimonial.quote}"
                </blockquote>

                {/* Author Block */}
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.avatar}
                    alt={`Portrait of ${testimonial.author}`}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div
                      className="text-base font-semibold text-gray-900"
                      style={{ fontFamily: "Inter, system-ui, sans-serif" }}
                    >
                      {testimonial.author}
                    </div>
                    <div
                      className="text-sm text-gray-600"
                      style={{ fontFamily: "Inter, system-ui, sans-serif" }}
                    >
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16">
            <div className="bg-blue-50 rounded-2xl p-8 md:p-12 border border-blue-100">
              <h3
                className="text-2xl md:text-3xl font-bold text-blue-900 mb-4"
                style={{ fontFamily: "Instrument Serif, serif" }}
              >
                Ready to transform your management workflow?
              </h3>
              <p
                className="text-blue-700 mb-8 max-w-2xl mx-auto"
                style={{ fontFamily: "Inter, system-ui, sans-serif" }}
              >
                Join hundreds of music professionals who have streamlined their operations with our comprehensive toolkit.
              </p>
              <div className="flex items-center justify-center gap-4 mb-6">
                <span className="text-2xl text-blue-400 line-through">$297 USD</span>
                <span className="text-3xl md:text-4xl font-bold text-blue-600">$67</span>
              </div>
              <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg rounded-2xl transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                Get Your Toolkit Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}