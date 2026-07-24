import React from "react";

export const experiences = [
  {
    id: 1,
    company: "Blue Sky Electric Company",
    role: "Power Systems Intern",
    duration: "2025",
    location: "Somalia",
    summary: "Monitored power plant protection schemes, relay settings, control room workflows, and grid load management.",
    skills: ["Protection Relays", "Control Room", "Load Flow"],
  },
  {
    id: 2,
    company: "ENRUN INDIA",
    role: "Electrical Design Engineer Intern",
    duration: "2024 – 2025",
    location: "India",
    summary: "Designed 150kW solar plant & DG synchronization panels with AGC-150 controllers and AutoCAD drawings.",
    skills: ["AutoCAD Electrical", "DG Panels", "Solar PV"],
  },
  {
    id: 3,
    company: "SOLARGEN",
    role: "Technical Engineer Intern",
    duration: "2022 – 2023",
    location: "Somalia",
    summary: "Assisted commercial solar PV system sizing, installation, and renewable microgrid technical design.",
    skills: ["Solar Systems", "Microgrid Design"],
  },
  {
    id: 4,
    company: "Al-Islam School",
    role: "Mathematics Teacher",
    duration: "2020 – 2023",
    location: "Somalia",
    summary: "Taught advanced mathematics, analytical reasoning, and technical problem-solving.",
    skills: ["Mathematics", "Problem Solving"],
  },
];

export default function Experience() {
  return (
    <section className="space bg-white overflow-hidden" id="experience">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-8 col-lg-10">
            <div className="title-area text-center wow img-custom-anim-top animated" data-wow-duration="0.6s">
              <h2 className="sec-title">Work Experience</h2>
            </div>
          </div>
        </div>
        <div className="row gy-4">
          {experiences.map((exp, i) => (
            <div
              key={exp.id}
              className="col-lg-6 wow img-custom-anim-top animated"
              data-wow-duration="0.6s"
              data-wow-delay={`${0.1 + i * 0.08}s`}
            >
              <div className="feature-card h-100 p-4">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div>
                    <span className="badge bg-primary px-2 py-1 mb-2 d-inline-block" style={{ fontSize: "0.7rem" }}>
                      {exp.duration}
                    </span>
                    <h4 className="feature-card-title mb-1">
                      {exp.role}
                    </h4>
                    <h6 className="text-muted fw-normal mb-0">
                      {exp.company} • {exp.location}
                    </h6>
                  </div>
                </div>
                <p className="feature-card-text mb-0">
                  {exp.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
