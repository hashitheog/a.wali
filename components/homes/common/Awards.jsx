import { awardsData } from "@/data/awards";
import Link from "next/link";
import React from "react";

export default function Awards() {
  return (
    <div className="award-area-1 space overflow-hidden" id="education">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-8 col-lg-10">
            <div className="title-area text-center mb-50">
              <h2 className="sec-title">Education & Certifications</h2>
              <p className="sec-text mt-3">
                Academic qualifications, honors, research presentation awards, and specialized industrial automation certifications.
              </p>
            </div>
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <ul className="award-wrap-area">
              {awardsData.map((elm, i) => (
                <li key={i} className="single-award-list">
                  <span className="award-year">{elm.year}</span>
                  <div className="award-details">
                    <h4>
                      <a href="#education">
                        {elm.name}
                      </a>
                    </h4>
                    <p>{elm.description}</p>
                  </div>
                  <span className="award-tag">{elm.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
