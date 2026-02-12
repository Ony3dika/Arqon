import { useState } from "react";

import cantilevered from "/public/pic2.jpg";
import poolVilla from "/public/pic3.jpg";
import terraVilla from "/public/pic5.jpg";
import amberCanopy from "/public/pic6.jpg";
import obsidianHall from "/public/pic7.jpg";
import amber from "/public/amber.svg";
import obsidian from "/public/obsidian.svg";
import canti from "/public/canti.svg";
import soleil from "/public/soleil.svg";
import terra from "/public/terra.svg";

let projects = [
  {
    name: "Cantilevered modernist villa",
    image: cantilevered,
    floor_plan: canti,
    description:
      "Floor plan: sky-blue theme, first floor showing master suite, bed 2, upper terrace with planted tree, staircase down. Dwg. A-301",
    date: "2025",
  },
  {
    name: "Contemporary pool villa",
    image: poolVilla,
    floor_plan: soleil,
    description:
      "Floor plan: warm cream theme, ground floor showing open-plan living/dining, kitchen, pool (14×6m), sunlounger deck, staircase up. Dwg. A-401",
    date: "2025",
  },
  {
    name: "Provençal vernacular villa",
    image: terraVilla,
    floor_plan: terra,
    description:
      "Floor plan: warm dusk theme, ground floor showing living room with fireplace, kitchen/dining, WC, outdoor terrace, sliding doors, chimney. Dwg. A-501",
    date: "2024",
  },
  {
    name: "Amber Canopy — Wellness Lounge",
    image: amberCanopy,
    floor_plan: amber,
    description:
      "Floor Plan: includes dimensions (8,500 ×6 ,200mm), material legend, scale bar, north arrow, and Arqon studio title block at 1200 × 680 as an architectural drawing sheet.",
    date: "2024",
  },
  {
    name: "Obsidian Hall · Dark luxury residence",
    image: obsidianHall,
    floor_plan: obsidian,
    description:
      "polished concrete corridors lit by aged brass sconces, stone-clad walls that absorb light rather than reflect it, and a floating staircase that rises like a sculptural object",
    date: "2024",
  },
];

const Projects = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <main className="flex flex-col items-center gap-10 py-20 ">
      {projects.map((project, index) => (
        <div
          key={project.name}
          className="flex px-2 flex-col items-end gap-y-5 md:w-3/5"
        >
          <div
            className="group relative w-full overflow-clip"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <img
              className={`transition-all duration-500 ease-in-out group-hover:scale-105 ${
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
          <div className="flex flex-col items-start justify-between gap-y-5 lg:w-3/5 lg:flex-row">
            <div className="flex w-full items-center justify-between lg:basis-1/2">
              <h2>{project.name}</h2> <p>{project.date}</p>
            </div>
            <p className="basis-1/3">{project.description}</p>
          </div>
        </div>
      ))}
    </main>
  );
};

export default Projects;
