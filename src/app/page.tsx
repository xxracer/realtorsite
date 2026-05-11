import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import Trust from "./sections/Trust";
import Services from "./sections/Services";
import About from "./sections/About";
import Listings from "./sections/Listings";
import Process from "./sections/Process";
import Cities from "./sections/Cities";
import FAQ from "./sections/FAQ";
import Footer from "./sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Trust />
        <Services />
        <About />
        <Listings />
        <Process />
        <Cities />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
