import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Hero() {
  return (
    <div className="hero-wrapper hero-2" id="hero">
      <div className="hero-2-thumb wow img-custom-anim-right animated">
        <Image
          width={1082}
          height={728}
          src="/assets/img/hero/header-user.jpg"
          alt="Engineering & Development"
          style={{ filter: "brightness(0.78)" }}
        />
      </div>
      <div className="container">
        <div className="hero-style2">
          <div className="row">
            <div className="col-lg-9">
              <h1 className="hero-title wow img-custom-anim-left animated text-white">
                Electrical Engineer
              </h1>
            </div>
            <div className="col-lg-10 offset-lg-2">
              <h1 className="hero-title wow img-custom-anim-right animated text-white">
                & Researcher
              </h1>
            </div>
            <div className="col-xxl-4 col-xl-5 col-lg-6">
              <p className="hero-text wow img-custom-anim-left animated text-white">
                Power Systems • Industrial Automation • Smart Grid • Renewable Energy
              </p>
              <div className="btn-group fade_left">
                <a
                  href="#projects"
                  className="btn style2 wow img-custom-anim-left animated"
                >
                  <span className="link-effect">
                    <span className="effect-1">VIEW WORKS</span>
                    <span className="effect-1">VIEW WORKS</span>
                  </span>
                </a>
              </div>
            </div>
          </div>
          <div className="row justify-content-end">
            <div className="col-xxl-6 col-xl-7 col-lg-9">
              <div className="wow img-custom-anim-right animated">
                <div className="hero-contact-wrap">
                  Power Systems & Smart Grid Engineer
                </div>
                <div className="hero-contact-wrap">
                  <a href="mailto:mr.abdiwalihussein@gmail.com">
                    mr.abdiwalihussein@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
