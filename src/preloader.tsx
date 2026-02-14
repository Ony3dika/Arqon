import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import logo from "/public/logo.png";

const Preloader = () => {
  const container = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline();
      tl.to(counterRef.current, {
        width: "100%",
        duration: 3,
        ease: "power2.out",
      })
        .to(
          ".loader-text",
          {
            opacity: 0,
            y: -20,
            duration: 0.5,
            ease: "power2.in",
          },
          "-=0.5",
        )
        .to(container.current, {
          yPercent: -100,
          duration: 1,
          ease: "expo.inOut",
          onComplete: () => {
            // Optional: unmount or hide logic if managed by parent,
            // but here it just slides out of view.
            if (container.current) container.current.style.display = "none";
          },
        });
    },
    { scope: container },
  );

  return (
    <div
      ref={container}
      className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-black text-white"
    >
      <div className="loader-text flex flex-col items-center gap-4">
        {/* <h1 className="major-mono text-4xl font-bold lg:text-7xl">ARqoN</h1> */}
        <img className="h-32 lg:h-40" src={logo} alt="logo" />
        <div className="h-[0.5px] w-32 overflow-hidden bg-neutral-700 lg:w-48">
          <div ref={counterRef} className="h-full w-0 bg-white" />
        </div>
      </div>
    </div>
  );
};

export default Preloader;
