export default function Footer() {
  const popularPosts = [
    "Artist Booking Email Templates",
    "How to Negotiate Better Deals",
    "Tour Budget Planning Guide",
    "Social Media Strategy for Artists"
  ];

  const categories = [
    "Startup Templates",
    "Touring Resources", 
    "Recording Tools",
    "Marketing Materials",
    "Financial Planning"
  ];

  const resources = [
    "Blog",
    "Magazine",
    "Free Startup Kit",
    "Industry Reports",
    "Webinar Library"
  ];

  return (
    <>
      {/* Google Fonts import */}
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      <footer
        className="bg-gray-900 text-white py-16 px-6"
        style={{ fontFamily: "Inter, system-ui, sans-serif" }}
      >
        <div className="max-w-[1200px] mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            
            {/* Popular Posts Section */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-6">
                Popular Posts
              </h3>
              <ul className="space-y-3">
                {popularPosts.map((post, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-white transition-colors duration-150 text-sm leading-relaxed"
                    >
                      {post}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories Section */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-6">
                Categories
              </h3>
              <ul className="space-y-3">
                {categories.map((category, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-white transition-colors duration-150 text-sm leading-relaxed"
                    >
                      {category}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Section */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-6">
                Resources
              </h3>
              <ul className="space-y-3">
                {resources.map((resource, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-white transition-colors duration-150 text-sm leading-relaxed"
                    >
                      {resource}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Us Section */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-6">
                Contact Us
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-300 text-sm mb-2">Email us at:</p>
                  <a
                    href="mailto:hello@artistmanagementtoolkit.com"
                    className="text-blue-400 hover:text-blue-300 transition-colors duration-150 text-sm"
                  >
                    hello@artistmanagementtoolkit.com
                  </a>
                </div>
                <div>
                  <p className="text-gray-300 text-sm mb-2">Support:</p>
                  <a
                    href="mailto:support@artistmanagementtoolkit.com"
                    className="text-blue-400 hover:text-blue-300 transition-colors duration-150 text-sm"
                  >
                    support@artistmanagementtoolkit.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Logo and Brand Section */}
          <div className="text-center mb-12 py-8 border-t border-gray-800">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">AM</span>
              </div>
              <span className="text-white font-semibold text-xl">
                Artist Management Toolkit
              </span>
            </div>
            <p className="text-gray-400 text-sm max-w-2xl mx-auto leading-relaxed">
              Empowering music professionals with the tools and templates needed to build successful, 
              sustainable careers in the music industry. Your complete management solution in one package.
            </p>
          </div>

          {/* Bottom Section - Copyright and Legal */}
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 pt-8 border-t border-gray-800">
            {/* Copyright */}
            <div className="text-gray-400 text-sm order-2 md:order-1">
              © 2024 Artist Management Toolkit. All rights reserved.
            </div>

            {/* Legal Links */}
            <div className="flex items-center order-1 md:order-2">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((link, index, array) => (
                <div key={link} className="flex items-center">
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white text-sm font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900 rounded px-2 py-1"
                  >
                    {link}
                  </a>
                  {index < array.length - 1 && (
                    <span className="text-gray-600 text-sm mx-4">|</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}