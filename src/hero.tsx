import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const bgRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.to(bgRef.current, {
        scale: 1.2,
        ease: "none",
        scrollTrigger: {
          trigger: bgRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { dependencies: [], scope: bgRef },
  );

  return (
    <main className="relative flex h-[120vh] flex-col overflow-hidden text-white">
      {/* Bg Hero */}
      <div ref={bgRef} className="hero-bg absolute inset-0 size-full" />
      <div className="item relative z-10 flex h-full flex-col justify-around">
        <section className="absolute bottom-10 left-0 grid grid-cols-5 gap-3 px-3 text-lg text-white/60 lg:px-3">
          <p className="col-start-1 col-end-5 md:col-start-3">
            Arqon is a full-service architecture and design studio shaping
            buildings conceived with rigor, built with care, and inhabited with
            meaning.
          </p>

          <p className="col-start-1 col-end-1 hidden lg:block">
            We work at the intersection of form, function, and the human
            experience.
          </p>
        </section>

        {/* Soul */}
        <div className="grid grid-cols-3 gap-5 gap-x-10 border-t border-white/40 px-1 pt-10 text-3xl lg:grid-cols-5 lg:px-3 lg:text-8xl">
          <span>Where</span>
          <span className="col-start-1 lg:col-start-3 lg:col-end-5">
            Structure
          </span>
          <span className="col-start-2 lg:col-start-5">Meets </span>
          <span className="text-primary col-start-2 lg:col-start-2">Soul</span>
        </div>
      </div>
    </main>
  );
};

export default Hero;
