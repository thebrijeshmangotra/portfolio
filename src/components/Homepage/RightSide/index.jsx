import React from "react";
import About from "./About";
import Tech from "./Tech";
import Experience from "./Experience";
import Projects from "./Projects";
import Footer from "./Footer";
import GitCalendar from "./GitCalendar";
import ContactInfo from "./ContactInfo";

const RightSideSection = () => {
  return (
    <div className="flex flex-col gap-y-16 md:gap-y-32 transition-all">
      <About />
      <Tech />
      <Experience />
      <Projects />
      <GitCalendar />
      <ContactInfo />
      <Footer />
    </div>
  );
};

export default RightSideSection;
