import { useEffect } from "react";
import "./App.css";
import Navbar from "./navbar";
import Hero from "./hero";
import Projects from "./projects";
import About from "./about";
import Contact from "./contact";
import Footer from "./footer";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import Preloader from "./preloader";
import { useGSAP } from "@gsap/react";

function App() {
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  useGSAP(() => {
    gsap.registerPlugin(SplitText);
    document.querySelectorAll(".line").forEach((text) => {
      const splitText = new SplitText(text, { type: "lines" });
      gsap.from(splitText.lines, {
        opacity: 0,
        y: 100,
        stagger: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: text,
          start: "top 80%",
          end: "bottom 80%",
          scrub: 1,
          scroller: document.body,
        },
      });
    });
  }, []);
  return (
    <main className="bg-background questrial">
      <Preloader />
      <Navbar />
      <Hero />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
