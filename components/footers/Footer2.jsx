"use client";
import Socials from "./component/Socials";
import Image from "next/image";
import FooterLinks3 from "./component/FooterLinks3";

export default function Footer2() {
  return (
    <footer className="footer-wrapper footer-layout2 bg-white overflow-hidden">
      <div className="container">
        <div className="widget-area space-top">
          <div className="row justify-content-between">
            <div className="col-md-6 col-xl-5 col-lg-6">
              <div className="widget widget-newsletter footer-widget">
                <h3 className="widget_title">
                  Abdiwali Hussein Mohamed (A.Gabayre)
                </h3>
                <p style={{ lineHeight: "1.7" }}>
                  Electrical Engineer specializing in Power Systems Protection, Industrial Automation, Smart Grid Technology, and Renewable Energy. Published Scopus Researcher.
                </p>
                <div className="mt-3">
                  <a href="mailto:mr.abdiwalihussein@gmail.com" className="btn style2">
                    mr.abdiwalihussein@gmail.com
                  </a>
                </div>
              </div>
            </div>
            <div className="col-md-3 col-xl-3 col-lg-3">
              <div className="widget widget_nav_menu footer-widget">
                <h3 className="widget_title">Quick Navigation</h3>
                <div className="menu-all-pages-container">
                  <ul className="menu">
                    <li><a href="#summary">Professional Summary</a></li>
                    <li><a href="#expertise">Areas of Expertise</a></li>
                    <li><a href="#skills">Technical Skills</a></li>
                    <li><a href="#experience">Work Experience</a></li>
                    <li><a href="#research">Scopus Research</a></li>
                    <li><a href="#education">Education & Degrees</a></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-xl-auto col-lg-3">
              <div className="widget footer-widget widget-contact">
                <h3 className="widget_title">Contact Info</h3>
                <ul className="contact-info-list">
                  <li>
                    <strong>Email:</strong> <br />
                    <a href="mailto:mr.abdiwalihussein@gmail.com">
                      mr.abdiwalihussein@gmail.com
                    </a>
                  </li>
                  <li className="mt-2">
                    <strong>Status:</strong> <br />
                    Seeking Graduate & Research Roles
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="copyright-wrap">
          <div className="row gy-3 justify-content-between align-items-center">
            <div className="col-md-6">
              <p className="copyright-text" suppressHydrationWarning>
                Copyright © {new Date().getFullYear()} A.Gabayre (Abdiwali Hussein Mohamed). All rights reserved.
              </p>
            </div>
            <div className="col-md-6 align-self-center">
              <div className="social-btn style3 justify-content-md-end">
                <Socials />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
