import { blogs } from "@/data/blogs";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Blogs() {
  return (
    <section className="blog-area space" id="research">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-7 col-lg-8">
            <div className="title-area text-center">
              <h2 className="sec-title">Research & Publications</h2>
            </div>
          </div>
        </div>
        <div className="row gy-30 justify-content-center">
          {blogs.slice(0, 3).map((elm, i) => (
            <div key={i} className="col-lg-4 col-md-6">
              <div className="blog-card style2">
                <div className="blog-img" style={{ position: "relative", overflow: "hidden", borderRadius: "12px", height: "440px" }}>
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
                    width={500}
                    height={440}
                    src={elm.image}
                    alt="research publication image"
                    style={{ height: "440px", width: "100%", filter: "brightness(1.05) contrast(1.05)", objectFit: "cover" }}
                  />
                </div>
                <div className="blog-content">
                  <div className="post-meta-item blog-meta">
                    <span>{elm.date}</span>
                    <span>{elm.category}</span>
                  </div>
                  <h4 className="blog-title">{elm.title}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
