import { useEffect } from "preact/hooks";
import GLightbox from "glightbox";
import "./app.css";

import Hero from "./components/hero/Hero";
import Header from "./components/header/Header";
import About from "./components/about/About";
import Scholarship from "./components/scholarship/Scholarship";
import Events from "./components/events/Events";
import CallToAction from "./components/call-to-action/CallToAction";
import Team from "./components/team/Team";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";

const App = () => {
  useEffect(() => {
    // Controls nav menu
    const mobileNavToggleBtn = document.querySelector(".mobile-nav-toggle");
    function mobileNavToogle() {
      document?.querySelector("body")?.classList.toggle("mobile-nav-active");
      mobileNavToggleBtn?.classList.toggle("bi-list");
      mobileNavToggleBtn?.classList.toggle("bi-x");
    }
    mobileNavToggleBtn?.addEventListener("click", mobileNavToogle);

    // light box gallery
    GLightbox({
      selector: ".glightbox",
    });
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
      {/* <!-- Preloader --> */}
      {/* <div id="preloader"></div> */}
    </>
  );
};

export default App;
