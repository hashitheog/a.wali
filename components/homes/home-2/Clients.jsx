import { clients } from "@/data/clients";
import Image from "next/image";
import React from "react";

export default function Clients() {
  return (
    <div className="client-area-1 overflow-hidden space-bottom" id="software">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-7 col-lg-8">
            <div className="title-area text-center mb-40">
              <h2 className="sec-title text-dark">Software & Engineering Tools</h2>
              <p className="sec-text text-dark opacity-75 mt-2">
                Core power systems simulation, CAD electrical design, PLC automation, and telemetry software.
              </p>
            </div>
          </div>
        </div>
        <div className="row g-4 justify-content-center">
          {clients.map((elm, i) => (
            <div key={i} className="col-lg-3 col-md-6 col-sm-6">
              <div className="software-card p-3 border text-center rounded h-100" style={{ background: "#111", borderColor: "#222", transition: "all 0.3s ease" }}>
                <div className="mb-3 overflow-hidden rounded" style={{ height: "140px", position: "relative" }}>
                  <Image
                    fill
                    src={elm.img}
                    alt={elm.name}
                    style={{ objectFit: "cover", filter: "brightness(0.95)" }}
                  />
                </div>
                <span className="d-block fw-bold text-white mb-1" style={{ letterSpacing: "1px", fontSize: "0.85rem", fontFamily: "var(--title-font)" }}>
                  {elm.name}
                </span>
                <span className="text-muted" style={{ fontSize: "0.75rem" }}>
                  {elm.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
