import { useState } from "react";

export default function CategoryNav() {
  const [activeCategory, setActiveCategory] = useState("startup");

  const categories = [
    { id: "startup", name: "Startup", icon: "🚀" },
    { id: "touring", name: "Touring", icon: "🎤" },
    { id: "recording", name: "Recording", icon: "🎵" },
    { id: "marketing", name: "Marketing", icon: "📢" },
    { id: "money", name: "Money", icon: "💰" },
  ];

  const scrollToSection = (categoryId) => {
    setActiveCategory(categoryId);
    const element = document.getElementById(categoryId);
    if (element) {
      const headerHeight = 64; // Header height
      const navHeight = 80; // This nav height
      const offset = headerHeight + navHeight;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      {/* Google Fonts import */}
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      <div
        className="sticky top-16 z-40 bg-white border-b border-gray-200 py-4"
        style={{ fontFamily: "Inter, system-ui, sans-serif" }}
      >
        <div className="max-w-[1200px] mx-auto px-6">
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-center space-x-8">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => scrollToSection(category.id)}
                className={`
                  flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 font-medium text-sm
                  ${
                    activeCategory === category.id
                      ? "bg-blue-50 text-blue-600 border-b-2 border-blue-600"
                      : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
                  }
                `}
              >
                <span>{category.icon}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <select
              value={activeCategory}
              onChange={(e) => scrollToSection(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.icon} {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </>
  );
}