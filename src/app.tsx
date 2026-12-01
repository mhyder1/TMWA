import { useEffect } from "preact/hooks";
import GLightbox from "glightbox";
import "./app.css";

import useAOS from "./hooks/useAOS";
import useScrolledBody from "./hooks/useScrolledBody";

import Header from "./components/header/Header";
import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Events from "./components/events/Events";
import CallToAction from "./components/call-to-action/CallToAction";
import Team from "./components/team/Team";
import Scholarship from "./components/scholarship/Scholarship";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";
import ScrollTop from "./components/scroll-top/ScrollTop";

const App = () => {
  // Animations on scroll (AOS) + header "scrolled" state
  useAOS();
  useScrolledBody();

  useEffect(() => {
    // Controls nav menu
    const mobileNavToggleBtn = document.querySelector(".mobile-nav-toggle");
    function mobileNavToggle() {
      document?.querySelector("body")?.classList.toggle("mobile-nav-active");
      mobileNavToggleBtn?.classList.toggle("bi-list");
      mobileNavToggleBtn?.classList.toggle("bi-x");
    }
    mobileNavToggleBtn?.addEventListener("click", mobileNavToggle);

    // light box gallery
    try {
      GLightbox({
        selector: ".glightbox",
      });
    } catch (error) {
      console.warn("[gallery] GLightbox failed to initialize:", error);
    }
  }, []);

  return (
    <>
      <Header />
      <main class="main">
        <Hero />
        <About />
        <Events />
        <CallToAction />
        <Team />
        <Scholarship />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
    </>
  );
};

export default App;
