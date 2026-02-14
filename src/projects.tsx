import { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import cantilevered from "/public/pic2.jpg";
import poolVilla from "/public/pic3.jpg";
import office from "/public/pic8.jpg";
import terraVilla from "/public/pic5.jpg";
import amberCanopy from "/public/pic6.jpg";
import obsidianHall from "/public/pic7.jpg";
import amber from "/public/amber.svg";
import obsidian from "/public/obsidian.svg";
import canti from "/public/canti.svg";
import soleil from "/public/soleil.svg";
import terra from "/public/terra.svg";
import off from "/public/office.svg";

let projects = [
  {
    name: "Cantilevered modernist villa",
    image: cantilevered,
    floor_plan: canti,
    type: "Residential",
    description:
      "Floor plan: sky-blue theme, first floor showing master suite, bed 2, upper terrace with planted tree, staircase down. Dwg. A-301",
    date: "2025",
  },
  {
    name: "Contemporary pool villa",
    image: poolVilla,
    floor_plan: soleil,
    type: "Residential",
    description:
      "Floor plan: warm cream theme, ground floor showing open-plan living/dining, kitchen, pool (14×6m), sunlounger deck, staircase up. Dwg. A-401",
    date: "2025",
  },
  {
    name: "Blueprint Loft",
    image: office,
    floor_plan: off,
    type: "Co-working space",
    description:
      "Floor plan: floor-to-ceiling window wall, lounge cluster with blue sofa + accent chairs + leather ottoman on the persian rug, kitchen/bar island with stools, glazed meeting room with conference table, collaboration table with shell chairs, pendant light positions, indoor plants, and the exposed soffit ceiling indicator. Dwg. A-601.",
    date: "2024",
  },
  {
    name: "Provençal vernacular villa",
    image: terraVilla,
    floor_plan: terra,
    type: "Residential",
    description:
      "Floor plan: warm dusk theme, ground floor showing living room with fireplace, kitchen/dining, WC, outdoor terrace, sliding doors, chimney. Dwg. A-501",
    date: "2024",
  },
  {
    name: "Amber Canopy — Wellness Lounge",
    image: amberCanopy,
    floor_plan: amber,
    type: "Commercial",
    description:
      "Floor Plan: includes dimensions (8,500 ×6 ,200mm), material legend, scale bar, north arrow, and Arqon studio title block at 1200 × 680 as an architectural drawing sheet.",
    date: "2024",
  },
  {
    name: "Obsidian Hall",
    image: obsidianHall,
    floor_plan: obsidian,
    type: "Residential",
    description:
      "polished concrete corridors lit by aged brass sconces, stone-clad walls that absorb light rather than reflect it, and a floating staircase that rises like a sculptural object",
    date: "2024",
  },
];

const Projects = () => {
  gsap.registerPlugin(ScrollTrigger);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const cursorLabel = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.utils.toArray<HTMLDivElement>(".project").forEach((project) => {
      ScrollTrigger.create({
        trigger: project,
        start: "top top",
        pin: true,
        pinSpacing: false,
        scrub: true,
        scroller: document.body,
      });
    });
  });

  const moveCursor = (x: number, y: number) => {
    gsap.to(cursorLabel.current, {
      left: x,
      top: y,
      duration: 0.4,
      ease: "power3",
    });
  };

  const scaleCursor = (scale: number) => {
    gsap.to(cursorLabel.current, {
      scale: scale,
      duration: 0.3,
      opacity: scale === 0 ? 0 : 1,
      ease: "power3",
    });
  };

  return (
    <main id="work" className="main flex flex-col items-center gap-y-10 py-20">
      {projects.map((project, index) => (
        <section
          key={project.name}
          className="project bg-background relative isolate flex h-screen flex-col items-center justify-center gap-y-2 px-3 md:w-screen"
        >
          <p className="major-mono line absolute top-1/4 left-5 z-10 -translate-x-1/2 text-3xl font-black md:top-1/2 md:left-1/6">
            {index + 1}
          </p>

          <p className="major-mono line pointer-events-none absolute right-3 bottom-1/4 z-20 overflow-x-clip text-end text-lg text-white opacity-70 mix-blend-difference md:top-1/2 md:w-1/4 md:-translate-y-1/2 lg:text-xl">
            {project.name}
          </p>
          <div
            className="group relative cursor-none overflow-clip w-full md:w-3/5"
            onMouseEnter={() => scaleCursor(1)}
            onMouseLeave={() => scaleCursor(0)}
            onMouseMove={(e) => moveCursor(e.clientX, e.clientY)}
            onClick={() =>
              setTimeout(() => {
                index === hoveredIndex
                  ? setHoveredIndex(null)
                  : setHoveredIndex(index);
              }, 200)
            }
          >
            <img
              className={`project-img transition-all duration-500 ease-in-out h-full w-full object-cover group-hover:scale-105 ${
                hoveredIndex === index ? "opacity-0" : "opacity-100"
              }`}
              src={project.image}
              alt={project.name}
            />
            <img
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-105 ${
                hoveredIndex === index ? "opacity-100" : "opacity-0"
              }`}
              src={project.floor_plan}
              alt={`${project.name} floor plan`}
            />
          </div>
          <div className="flex w-11/12 flex-row items-start justify-between text-sm lg:w-3/5 lg:text-base">
            <h2>{project.name}</h2> <p>{project.date}</p>
            <p>{project.type}</p>
          </div>
        </section>
      ))}
      <div className="h-screen"></div>
      <div
        ref={cursorLabel}
        className="pointer-events-none fixed top-0 left-0 z-50 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background text-black opacity-0 major-mono"
      >
        click
      </div>
    </main>
  );
};

export default Projects;
