import About from "@/components/About";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Location from "@/components/Location";
import Menu from "@/components/Menu";
import StickyBar from "@/components/StickyBar";

export default function Home() {
  return (
    <main className="relative">
      <Header />
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <Location />
      <Footer />
      <StickyBar />
      {/* breathing room so sticky bar never covers footer on mobile */}
      <div className="h-24 md:hidden" />
    </main>
  );
}
