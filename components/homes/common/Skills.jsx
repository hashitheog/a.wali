import SkillProgress from "@/components/common/SkillProgress";
import { skillsData } from "@/data/skills";
import Image from "next/image";
import React from "react";

export default function Skills() {
  return (
    <div className="service-area-1 space bg-theme shape-mockup-wrap" id="skills">
      <div
        className="service-img-1-1 shape-mockup wow img-custom-anim-left animated"
        data-wow-duration="1.5s"
        data-wow-delay="0.2s"
        style={{ top: "-100px", left: "0px", bottom: "140px" }}
        data-left="0"
        data-top="-100px"
        data-bottom="140px"
      >
        <Image
          width={838}
          height={788}
          src="/assets/img/normal/skills-lab.jpg"
          alt="Technical Skills Lab"
          style={{ filter: "brightness(1.05) contrast(1.05)", objectFit: "cover" }}
        />
      </div>
      <div className="container">
        <div className="row align-items-center justify-content-end">
          <div className="col-lg-6">
            <div className="about-content-wrap">
              <div className="title-area mb-0">
                <h2 className="sec-title text-dark">
                  Technical Skills
                </h2>
                <p className="sec-text mt-25 mb-40 text-dark opacity-75">
                  Power system analysis, industrial automation, relay protection, and electrical design software.
                </p>
                {skillsData.map((skill) => (
                  <div key={skill.id} className="skill-feature">
                    <h3 className="skill-feature_title text-dark">{skill.title}</h3>
                    <div className="progress">
                      <SkillProgress progress={skill.progress} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
