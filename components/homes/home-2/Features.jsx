import { featureData } from "@/data/features";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Features() {
  return (
    <div className="feature-area-1 space" id="expertise">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-6 col-lg-8">
            <div className="title-area text-center wow img-custom-anim-top animated" data-wow-duration="0.6s">
              <h2 className="sec-title">Areas of Expertise</h2>
            </div>
          </div>
        </div>
        <div className="row gy-4 align-items-center justify-content-center">
          {featureData.map((elm, i) => (
            <div
              key={i}
              className="col-xxl-6 col-lg-6 col-md-6 wow img-custom-anim-top animated"
              data-wow-duration="0.6s"
              data-wow-delay={`${0.1 + i * 0.08}s`}
            >
              <div className="feature-card h-100">
                <div className="feature-card-icon">
                  <Image width={40} height={40} src={elm.iconSrc} alt="icon" />
                </div>
                <h4 className="feature-card-title">
                  <a href="#expertise">{elm.title}</a>
                </h4>
                <p className="feature-card-text">{elm.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
