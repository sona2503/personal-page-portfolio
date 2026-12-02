"use client";

import Hero from "@/components/sections/Hero";
import Portfolio from "@/components/sections/Portfolio";
import Products from "@/components/sections/Products";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Certificates from "@/components/sections/Certificates";
import Contact from "@/components/sections/Contact";
import { useRevealAnimation } from "@/hooks/useRevealAnimation";

export default function Home() {
  useRevealAnimation();

  return (
    <main>
      <Hero />
      <Portfolio />
      <Products />
      <Experience />
      <Skills />
      <Certificates />
      <Contact />
    </main>
  );
}