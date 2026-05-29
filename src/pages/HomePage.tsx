import Header from "../components/Header";
import Hero from "../components/Hero";
import Expertise from "../components/Expertise";
import Services from "../components/Services";
import Education from "../components/Education";
import InvestmentSimulator from "../components/InvestmentSimulator";
import Testimonials from "../components/Testimonials";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Expertise />
        <Services />
        <Education />
        <InvestmentSimulator />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
