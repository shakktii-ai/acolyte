
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import TrustSection from "./components/Trust";
import WhyChoose from "./components/WhyChoose";
import Methodology from "./components/Methodology";
import Support from "./components/Support";
import Leadership from "./components/Leadership";
import Testimonials from "./components/Testimonial";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* <Navbar /> */}
        <div className="pt-[80px]">
        <Hero />
      </div>
      <TrustSection/>
      <WhyChoose/>
      <Methodology/>
      <Support/>
      <Leadership/>
      <Testimonials/>
      <CTASection/>
      {/* <Footer/> */}
    </main>
  );
}
