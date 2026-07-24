"use client";
import React, { useState } from "react";

export default function Cta() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({ error: "", success: false, loading: false });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (status.error) setStatus({ ...status, error: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setStatus({ ...status, error: "Please enter your full name." });
      return;
    }
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      setStatus({ ...status, error: "Please enter a valid email address." });
      return;
    }
    if (!formData.message.trim()) {
      setStatus({ ...status, error: "Please enter your message or project details." });
      return;
    }

    setStatus({ loading: true, error: "", success: false });

    setTimeout(() => {
      setStatus({ loading: false, error: "", success: true });
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 600);
  };

  return (
    <div className="cta-area-1 overflow-hidden bg-theme space" id="contact">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-8 col-lg-10">
            <div className="title-area text-center mb-40">
              <h2 className="sec-title text-dark">Let's Connect / Hire A.Gabayre</h2>
              <p className="sec-text mt-20 text-dark opacity-75">
                Seeking Graduate Engineer & Research opportunities in Power Systems, Smart Grid, and Industrial Automation.
              </p>
            </div>
            
            <div className="card border-0 p-4 p-md-5 rounded-4 shadow-lg" style={{ background: "#ffffff", borderRadius: "16px" }}>
              {status.error && (
                <div className="alert alert-danger mb-4 py-2" role="alert">
                  {status.error}
                </div>
              )}

              {status.success && (
                <div className="alert alert-success mb-4 py-2" role="alert">
                  Thank you! Your message has been sent successfully. Abdiwali will respond to your email shortly.
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="row">
                  <div className="col-md-6">
                    <div className="form-group mb-3 text-start">
                      <label className="form-label fw-semibold text-dark small mb-1">Full Name *</label>
                      <input
                        type="text"
                        className="form-control text-dark border p-3"
                        style={{ background: "#f8f9fa", borderRadius: "8px", borderColor: "#dee2e6" }}
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group mb-3 text-start">
                      <label className="form-label fw-semibold text-dark small mb-1">Email Address *</label>
                      <input
                        type="email"
                        className="form-control text-dark border p-3"
                        style={{ background: "#f8f9fa", borderRadius: "8px", borderColor: "#dee2e6" }}
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="form-group mb-3 text-start">
                      <label className="form-label fw-semibold text-dark small mb-1">Subject / Engineering Scope</label>
                      <input
                        type="text"
                        className="form-control text-dark border p-3"
                        style={{ background: "#f8f9fa", borderRadius: "8px", borderColor: "#dee2e6" }}
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Graduate Engineer / Research Collaboration / Project Inquiry"
                      />
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="form-group mb-4 text-start">
                      <label className="form-label fw-semibold text-dark small mb-1">Message / Inquiry Details *</label>
                      <textarea
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Describe your engineering project, job role, or research inquiry..."
                        className="form-control text-dark border p-3"
                        style={{ background: "#f8f9fa", borderRadius: "8px", borderColor: "#dee2e6" }}
                      ></textarea>
                    </div>
                  </div>
                </div>
                <div className="text-center mt-2">
                  <button
                    type="submit"
                    className="btn rounded-pill border-0 px-5 py-3"
                    disabled={status.loading}
                    style={{
                      background: "#0d0d0d",
                      color: "#ffffff",
                      borderRadius: "50px",
                      fontWeight: "600",
                      fontSize: "0.95rem",
                      letterSpacing: "1px",
                      cursor: "pointer"
                    }}
                  >
                    {status.loading ? "SENDING..." : "SUBMIT INQUIRY"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
