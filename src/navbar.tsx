import { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CiMenuFries } from "react-icons/ci";
import { TfiClose } from "react-icons/tfi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#hero",
        start: "bottom top", 
        end: "bottom top",
        toggleActions: "play none none reverse",
      },
    });

    tl.to(navRef.current, {
      color: "#000000",
      duration: 0.3,
      ease: "power2.out",
    }).to(
      ".nav-border",
      {
        borderColor: "rgba(0,0,0,0.1)",
        backgroundColor: "rgba(0,0,0,0.05)",
        duration: 0.3,
        ease: "power2.out",
      },
      "<",
    );
  }, []);

  if (isOpen) {
    gsap.to(container.current, {
      height: "auto",
      opacity: 1,
      duration: 0.5,
      borderBottom: 0,
      borderBottomLeftRadius: 4,
      borderBottomRightRadius: 4,
      ease: "power2.out",
    });
    gsap.fromTo(
      ".nav-link",
      { opacity: 0, y: -15 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        delay: 0.2,
        ease: "expo",
      },
    );
  } else {
    gsap.to(".nav-link", {
      opacity: 0,
      y: -15,
      stagger: 0.1,
      ease: "expo.out",
    });
    gsap.to(container.current, {
      height: 0,
      opacity: 0,
      duration: 0.55,
      ease: "power2.in",
    });
  }

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 z-50 flex w-screen flex-col items-center justify-center p-2 text-white transition-colors duration-300 md:p-3"
    >
      <div
        className={`nav-border flex w-2/3 items-center justify-between rounded-sm border border-neutral-300/10 bg-neutral-300/20 px-3 py-2 md:w-1/3 ${
          isOpen
            ? "rounded-b-none border-b-0 backdrop-blur-sm transition-all duration-10 ease-in-out"
            : "rounded-b-sm border-b backdrop-blur-[1px] duration-600 ease-in-out"
        }`}
      >
        <h1 className="major-mono font-black">ARqon</h1>

        <button onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
          {isOpen ? (
            <TfiClose className="transition-all delay-100 duration-200 ease-out hover:rotate-90" />
          ) : (
            <CiMenuFries size={20} />
          )}
        </button>
      </div>

      {/* Dropdown Menu */}
      <div
        ref={container}
        style={{ height: 0 }}
        className={`nav-border flex h-0 w-2/3 flex-col gap-2 overflow-hidden rounded-b-sm border-x border-b border-neutral-300/10 bg-neutral-300/20 px-3 opacity-0 backdrop-blur-[1px] md:w-1/3 ${
          isOpen ? "border-t-0 backdrop-blur-sm" : "backdrop-blur-[1px]"
        }`}
      >
        <div className="flex flex-col gap-2 py-3">
          <a href="#work" className="nav-link hover:text-neutral-500">
            Work
          </a>
          <a href="#about" className="nav-link hover:text-neutral-500">
            About
          </a>
          <a href="#contact" className="nav-link hover:text-neutral-500">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
