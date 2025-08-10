import Header from "../components/Header";
import Hero from "../components/Hero";
import CategoryNav from "../components/CategoryNav";
import TemplateSection from "../components/TemplateSection";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* HEADER SECTION */}
      <Header />

      {/* HERO SECTION */}
      <Hero />

      {/* CATEGORY NAVIGATION */}
      <CategoryNav />

      {/* TEMPLATE SECTIONS */}
      <TemplateSection />

      {/* TESTIMONIALS SECTION */}
      <Testimonials />

      {/* FOOTER SECTION */}
      <Footer />
    </div>
  );
}