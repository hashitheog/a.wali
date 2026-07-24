"use client";
import { allPortfolio } from "@/data/portfolio";
import Image from "next/image";
import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
export default function ProjectDetails({ portfolioId }) {
  const portfolioItem =
    allPortfolio.find((elm) => elm.id == portfolioId) || allPortfolio[6];
  const itemsImages = [
    { src: portfolioItem.imageSrc || "/assets/img/blog/ev-research.jpg", caption: `Figure 1: ${portfolioItem.title || "Power System Infrastructure"}` },
    { src: "/assets/img/normal/skills-lab.jpg", caption: "Figure 2: R&D Laboratory Testing & Hardware Telemetry Setup" },
    { src: "/assets/img/blog/substation-monitoring.jpg", caption: "Figure 3: Microcontroller Sensors & Remote Telemetry Unit" },
    { src: "/assets/img/portfolio/autocad-design.jpg", caption: "Figure 4: AutoCAD Single-Line Diagram & Panel Wiring Schematics" },
  ];
  const slideroptions = {
    arrows: true,
    dots: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: true,
    prevArrow: (
      <button type="button" className="slick-prev slick-arrow">
        <i className="fas fa-arrow-left"></i>
      </button>
    ),

    nextArrow: (
      <button type="button" className="slick-next slick-arrow">
        <i className="fas fa-arrow-right"></i>
      </button>
    ),
  };
  return (
    <div className="project-details-page-area space">
      <div className="container">
        <Slider className="row global-carousel default" {...slideroptions}>
          {itemsImages.map((elm, i) => (
            <div key={i} className="col-xl-12">
              <div className="project-inner-thumb mb-80 wow img-custom-anim-top animated" style={{ position: "relative", overflow: "hidden", borderRadius: "12px" }}>
                <div style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  background: "linear-gradient(135deg, rgba(13, 110, 253, 0.18) 0%, rgba(10, 25, 60, 0.45) 100%)",
                  zIndex: 2,
                  pointerEvents: "none"
                }} />
                <div style={{
                  position: "absolute",
                  bottom: "24px",
                  left: "24px",
                  zIndex: 3,
                  background: "rgba(13, 110, 253, 0.9)",
                  color: "#fff",
                  padding: "8px 20px",
                  borderRadius: "30px",
                  fontSize: "0.85rem",
                  fontWeight: "600",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.3)"
                }}>
                  {elm.caption}
                </div>
                <Image
                  width={1296}
                  height={700}
                  className="w-100"
                  src={elm.src}
                  alt={elm.caption}
                  style={{ filter: "brightness(1.02) contrast(1.02)", objectFit: "cover" }}
                />
              </div>
            </div>
          ))}
        </Slider>

        <div className="row justify-content-between flex-row-reverse">
          <div className="col-xl-3 col-lg-4">
            <div className="project-details-info mb-lg-0 mb-40 border p-4 rounded" style={{ background: "#fcfcfc" }}>
              <ul className="list-wrap">
                <li>
                  <span>Category:</span>{portfolioItem.category || "Electrical Engineering"}
                </li>
                <li>
                  <span>Software:</span>{portfolioItem.software || "MATLAB, AutoCAD"}
                </li>
                <li>
                  <span>Institution:</span>{portfolioItem.client || "LPU / Somali National Univ."}
                </li>
                <li>
                  <span>Date:</span>{portfolioItem.date || "2024 - 2026"}
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-8">
            <div className="title-area mb-35">
              <h2 className="sec-title">{portfolioItem.title}</h2>
              <p className="sec-text mt-30">
                {portfolioItem.description || "In-depth electrical engineering project featuring power distribution modeling, smart grid algorithm design, and real-time hardware telemetry implementation."}
              </p>
            </div>
            <h3>Challenge & Solution</h3>
            <p className="sec-text mb-n1 mt-3">
              <strong>Challenge:</strong> {portfolioItem.challenge || "Mitigating peak grid loads and voltage instability under variable operational conditions."}
            </p>
            <p className="sec-text mb-n1 mt-3">
              <strong>Solution:</strong> {portfolioItem.solution || "Implemented advanced control algorithms and automated switchgear interlocks."}
            </p>
            <h3 className="mt-35">Final Result</h3>
            <p className="sec-text mb-n1 mt-3">
              {portfolioItem.result || "Achieved 100% operational safety compliance, optimized energy distribution efficiency, and published peer-reviewed findings."}
            </p>
          </div>
          <div className="col-lg-12">
            <div className="inner__page-nav space-top mt-n1 mb-n1">
              <a href="/" className="nav-btn">
                <i className="fa fa-arrow-left"></i>
                <span>
                  <span className="link-effect">
                    <span className="effect-1">Back to Home</span>
                    <span className="effect-1">Back to Home</span>
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
