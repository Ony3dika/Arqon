import "./App.css";
import Navbar from "./components/navbar";
import Hero from "./hero";
import Projects from "./projects";
import Standard from "./standard";
import Contact from "./contact";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

function App() {
  const lenis = new Lenis();
  function raf(time: number) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);
  return (
    <main className="bg-background questrial pb-10">
      <Navbar />
      <Hero />
      <Projects />
      <Standard />
      <Contact />
    </main>
  );
}

export default App;
