"use client";
import { portfolioData2 } from "@/data/portfolio";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import Slider from "react-slick";

export default function Portfolio() {
  const sliderSettings = {
    slidesToShow: 3,
    slidesToScroll: 1,
    dots: true,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 2500,
    speed: 800,
    infinite: true,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <div className="portfolio-area-1 space overflow-hidden" id="projects">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-8 col-lg-10">
            <div className="title-area text-center">
              <h2 className="sec-title">Engineering Projects</h2>
              <p className="sec-text mt-3">
                Key industrial engineering projects, MATLAB/Simulink smart grid simulations, and embedded substation hardware deployments.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid p-0">
        <Slider
          className="row global-carousel gx-60 portfolio-slider"
          {...sliderSettings}
        >
          {portfolioData2.map((item) => (
            <div key={item.id} className="col-lg-4 sliderItem">
              <Link
                href={`/project-details/${item.id}`}
                className="portfolio-wrap style2 d-block"
              >
                <div className="portfolio-thumb" style={{ position: "relative", overflow: "hidden", borderRadius: "12px" }}>
                  <div style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    background: "linear-gradient(135deg, rgba(13, 110, 253, 0.18) 0%, rgba(10, 25, 60, 0.35) 100%)",
                    zIndex: 2,
                    pointerEvents: "none"
                  }} />
                  <Image
                    width={746}
                    height={540}
                    src={item.imageSrc}
                    alt={item.title}
                    style={{ filter: "brightness(1.05) contrast(1.05)", objectFit: "cover" }}
                  />
                </div>
                <div className="portfolio-details">
                  <ul className="portfolio-meta">
                    <li>{item.category}</li>
                  </ul>
                  <h3 className="portfolio-title">{item.title}</h3>
                </div>
              </Link>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}
