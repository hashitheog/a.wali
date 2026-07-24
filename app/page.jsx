import Header2 from "@/components/headers/Header2";
import SearchPopup from "@/components/headers/component/SearchPopup";
import Blogs from "@/components/homes/home-2/Blogs";
import Awards from "@/components/homes/common/Awards";
import Features from "@/components/homes/home-2/Features";
import Hero from "@/components/homes/home-2/Hero";
import Portfolio from "@/components/homes/home-2/Portfolio";
import Skills from "@/components/homes/common/Skills";
import Experience from "@/components/common/Experience";
import Facts from "@/components/about/Facts";
import React from "react";
import Clients from "@/components/homes/home-2/Clients";
import Cta from "@/components/homes/home-2/Cta";
import Footer2 from "@/components/footers/Footer2";
import MarqueeComponent from "@/components/common/Marquee";

export const metadata = {
  title: "A.Gabayre | Abdiwali Hussein Mohamed - Electrical Engineer & Researcher",
  description: "Portfolio of Abdiwali Hussein Mohamed (A.Gabayre) - Electrical Engineer, Power Systems Specialist, Industrial Automation Engineer, and Scopus-Indexed Smart Grid Researcher.",
};

export default function Home() {
  return (
    <>
      <SearchPopup />
      <Header2 />
      <Hero />
      <MarqueeComponent />
      <Facts />
      <Features />
      <Skills />
      <Experience />
      <Blogs />
      <Portfolio />
      <Awards />
      <Clients />
      <Cta />
      <Footer2 />
    </>
  );
}
