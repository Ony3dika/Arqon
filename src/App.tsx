import "./App.css";
import Navbar from "./components/navbar";
import Hero from "./hero";
import Projects from "./projects";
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
    <main className="bg-background questrial">
      <Navbar />
      <Hero />
      <Projects />
    </main>
  );
}

export default App;
