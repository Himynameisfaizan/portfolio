import React from "react";
import Hero from "./Hero";
import Projects from "./Projects";
import Intro from "./Intro";
import Experience from "./Experience";
import Tools from "./Tools";
import Summary from "./Summary";

const Portfolio = () => {
  return (
    <main className="w-full bg-[#EDF1F7] text-slate-900 selection:bg-indigo-600 selection:text-white">
      <Hero />
      <Projects />
      <Intro />
      <Experience />
      <Tools />
      <Summary />
    </main>
  );
};

export default Portfolio;