import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "./Hero";
import Projects from "./Projects";
import Certificates from "./Certificates";
import Skills from "./Skills";
import Footer from "./Footer";

const Whole = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 80);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <div className="dark:bg-dark-primary transition-colors duration-500 ease-in-out">
      {/* hero */}
      <Hero />

      {/* projects — pinned horizontal scroll */}
      <Projects />

      {/* certificates */}
      <Certificates />

      {/* skills + experience + tools */}
      <Skills />

      {/* footer */}
      <Footer />
    </div>
  );
};

export default Whole;
