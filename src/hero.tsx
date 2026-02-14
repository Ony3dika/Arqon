import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import pic1 from "/public/pic1.jpg";
import pic4 from "/public/pic4.jpg";
import pic10 from "/public/pic10.jpg";
import pic9 from "/public/pic9.jpg";

gsap.registerPlugin(ScrollTrigger);

const images = [pic1, pic4, pic10, pic9];

const Hero = () => {
  const bgRef = useRef<HTMLDivElement>(null);
  const layersRef = useRef<(HTMLDivElement | null)[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll-driven zoom
    if (bgRef.current) {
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
    }

    // Crossfade timeline
    const layers = layersRef.current.filter(Boolean) as HTMLDivElement[];
    if (layers.length < 2) return;

    // Start: first layer visible, rest hidden
    gsap.set(layers[0], { opacity: 1 });
    gsap.set(layers.slice(1), { opacity: 0 });

    const tl = gsap.timeline({ repeat: -1 });

    // Set line initial state
    if (lineRef.current) {
      gsap.set(lineRef.current, { width: "0%" });
    }

    layers.forEach((_, i) => {
      const next = (i + 1) % layers.length;

      // Animate line width from 0% to 100% during the 4s hold
      if (lineRef.current) {
        // Grow width from left over 5s
        tl.fromTo(
          lineRef.current,
          { width: "0%", xPercent: 0, opacity: 1 },
          { width: "100%", xPercent: 100, duration: 4, ease: "none" },
        );
      }

      // Then crossfade to next image over 1s
      tl.to(layers[next], { opacity: 1, duration: 1, ease: "power1.inOut" }).to(
        layers[i],
        { opacity: 0, duration: 1, ease: "power1.inOut" },
        "<",
      );
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <main className="relative flex h-[120vh] flex-col overflow-hidden text-white">
      {/* Bg Hero — stacked image layers */}
      <div ref={bgRef} className="hero-bg absolute inset-0 isolate size-full">
        {images.map((src, i) => (
          <div
            key={src}
            ref={(el) => {
              layersRef.current[i] = el;
            }}
            className="absolute inset-0 size-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
      </div>

      <div className="item relative z-10 flex h-full flex-col justify-around">
        <section className="absolute bottom-10 left-0 grid grid-cols-5 gap-3 px-3 text-lg text-white/60 lg:px-3">
          <p className="line col-start-1 col-end-5 md:col-start-3">
            Arqon is a full-service architecture and design studio shaping
            buildings conceived with rigor, built with care, and inhabited with
            meaning.
          </p>

          <p className="line col-start-1 col-end-1 hidden lg:block">
            We work at the intersection of form, function, and the human
            experience.
          </p>
        </section>

        {/* Soul */}
        <div className="relative grid grid-cols-3 gap-5 gap-x-10 px-1 pt-5 text-4xl lg:grid-cols-5 lg:px-3 lg:text-8xl">
          {/* Line Trace */}
          <div
            ref={lineRef}
            className="absolute top-0 left-0 h-px bg-white"
            style={{ width: 0 }}
          />
          <div className="absolute top-0 left-0 h-px w-screen bg-white/40" />

          <span className="line">Where</span>
          <span className="line col-start-1 col-end-5 lg:col-start-3">
            Structure <span className="inline lg:hidden">Meets </span>
          </span>
          <span className="line col-start-5 hidden lg:block">Meets </span>
          <span className="text-primary line col-start-1 lg:col-start-2">
            Soul
          </span>
        </div>
      </div>
    </main>
  );
};

export default Hero;
