"use client";
import Marquee from "react-fast-marquee";

export default function MarqueeComponent() {
  const marQueeItems = [
    {
      id: 1,
      href: "#expertise",
      text: "POWER SYSTEMS ENGINEERING",
      icon: "fas fa-bolt",
    },
    {
      id: 2,
      href: "#expertise",
      text: "SMART GRID TECHNOLOGY",
      icon: "fas fa-network-wired",
    },
    {
      id: 3,
      href: "#expertise",
      text: "INDUSTRIAL AUTOMATION (PLC & SCADA)",
      icon: "fas fa-microchip",
    },
    {
      id: 4,
      href: "#expertise",
      text: "RENEWABLE ENERGY & SOLAR PV",
      icon: "fas fa-solar-panel",
    },
    {
      id: 5,
      href: "#research",
      text: "EV CHARGING GRID RESEARCH (SCOPUS)",
      icon: "fas fa-car-battery",
    },
    {
      id: 6,
      href: "#expertise",
      text: "DG SYNCHRONIZATION & PROTECTION",
      icon: "fas fa-shield-alt",
    },
  ];
  return (
    <div className="container-fluid p-0 overflow-hidden">
      <div className="slider__marquee clearfix marquee-wrap">
        <div className="marquee_mode marquee__group">
          <Marquee pauseOnHover={true}>
            {marQueeItems.map((elm, i) => (
              <h6 key={i} className="item m-item">
                <a href={elm.href}>
                  <i className={elm.icon}></i> {elm.text}
                </a>
              </h6>
            ))}
          </Marquee>
        </div>
      </div>
    </div>
  );
}
