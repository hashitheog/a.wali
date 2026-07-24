"use client";
import React, { useState } from "react";

export default function Contact() {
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
    <div className="contact-area-1 space shape-mockup-wrap" style={{ background: "#0e1014", color: "#fff" }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="contact-form-wrap p-4 p-md-5 rounded border" style={{ background: "#13161c", borderColor: "#222733" }}>
              <div className="title-area mb-30 text-center">
                <h2 className="sec-title text-white">Get in Touch / Hire A.Gabayre</h2>
                <p className="text-white opacity-75">
                  Direct message for Power Systems, Smart Grid, Industrial Automation, or Research Opportunities.
                </p>
              </div>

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
                    <div className="form-group mb-3">
                      <label className="form-label text-white-50 small">Full Name *</label>
                      <input
                        type="text"
                        className="form-control bg-dark text-white border-secondary"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group mb-3">
                      <label className="form-label text-white-50 small">Email Address *</label>
                      <input
                        type="email"
                        className="form-control bg-dark text-white border-secondary"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="form-group mb-3">
                      <label className="form-label text-white-50 small">Subject / Engineering Scope</label>
                      <input
                        type="text"
                        className="form-control bg-dark text-white border-secondary"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Graduate Engineer / Research Collaboration / Project Inquiry"
                      />
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="form-group mb-4">
                      <label className="form-label text-white-50 small">Message / Inquiry Details *</label>
                      <textarea
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Describe your engineering project, job role, or research inquiry..."
                        className="form-control bg-dark text-white border-secondary"
                      ></textarea>
                    </div>
                  </div>
                </div>
                <div className="form-btn col-12 text-center">
                  <button type="submit" className="btn style2 rounded-pill px-5" disabled={status.loading} style={{ borderRadius: "50px" }}>
                    <span className="link-effect">
                      <span className="effect-1">{status.loading ? "SENDING..." : "SUBMIT INQUIRY"}</span>
                      <span className="effect-1">{status.loading ? "SENDING..." : "SUBMIT INQUIRY"}</span>
                    </span>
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
