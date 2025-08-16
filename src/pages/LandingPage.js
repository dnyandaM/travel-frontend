import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import busImage from '../assets/busimg.png'; // Adjust the path as necessary
import { useNavigate } from "react-router-dom";


const LandingPage = () => {
  const navigate = useNavigate();
  
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* HEADER */}
      <nav className="navbar navbar-expand-lg bg-danger text-white px-4 shadow-sm fixed-top">
        <div className="container-fluid">
          {/* Logo + App Name */}
          <a className="navbar-brand d-flex align-items-center text-white fw-bold" href="#">
            <img
              src="icon.webp"
              alt="Logo"
              className="me-2 rounded-circle img-fluid"
              style={{ width: "40px", height: "40px" }}
            />
            Saptashrungi Tours & Travels
          </a>

          {/* Help Dropdown */}
          <div className="dropdown ms-auto me-3">
          <button
        className="btn btn-light  d-flex align-items-center px-3 py-2 rounded-pill shadow-sm"
        type="button"
        onClick={() => navigate('/help')}
      >
        <i className="bi bi-question-circle me-2 fs-5"></i> 
        <span className="fw-semibold">Help</span>
      </button>
          </div>

           {/* Account Dropdown */}
    <div className="dropdown">
      <button
        className="btn btn-light dropdown-toggle d-flex align-items-center px-3 py-2 rounded-pill shadow-sm"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        <i className="bi bi-person-circle me-2 fs-5"></i> <span className="fw-semibold">Account</span>
      </button>
      <ul className="dropdown-menu dropdown-menu-end shadow-lg rounded-4 overflow-hidden">
        <li><hr className="dropdown-divider" /></li>
        <li>
          <a className="dropdown-item text-primary fw-bold text-center py-2 d-flex align-items-center justify-content-center" href="/login">
            <i className="bi bi-box-arrow-in-right me-2 fs-5"></i> Login
          </a>
        </li>
        <li>
          <a className="dropdown-item text-success fw-bold text-center py-2 d-flex align-items-center justify-content-center" href="/register">
            <i className="bi bi-person-plus me-2 fs-5"></i> Register
          </a>
        </li>
      </ul>
    </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-danger text-white text-center d-flex flex-column justify-content-center align-items-center mt-5 position-relative" style={{ minHeight: "500px", overflow: "hidden" }}>
  <h1 className="fw-bold">Welcome to Saptashrungi Tours & Travels</h1>
  <p>Your trusted travel partner for safe and comfortable journeys.</p>

  {/* Animated Bus Image */}
  <div className="bus-animation-container position-absolute" style={{ bottom: "20px", left: "0", animation: "moveBus 12s linear infinite" }}>
    <img src={busImage} alt="Bus" style={{ width: "200px" }} />
  </div>
</div>

{/* Add this CSS */}
<style>
  {`
    @keyframes moveBus {
      0% { left: -150px; transform: rotate(0deg); }  /* Start position */
      50% { transform: rotate(0deg); } /* Torque effect */
      100% { left: 100%; transform: rotate(0deg); } /* End position */
    }

    .bus-animation-container {
      position: relative;
    }
  `}
</style>

  {/* Popular Routes */}
<div className="container my-5">
  <h2 className="text-center mb-4 fw-bold">Popular Routes</h2>
  <div className="row g-4">
    {[
      "Mumbai → Pune", 
      "Nashik → Shirdi", 
      "Ahmedabad → Surat", 
      "Delhi → Jaipur", 
      "Bangalore → Chennai", 
      "Hyderabad → Goa"
    ].map((route, index) => (
      <div className="col-md-4" key={index}>
        <div className="card shadow-sm p-4 text-center">
          <h5>{route}</h5>
          <p>Starting from ₹{199 + index * 100}</p>
        </div>
      </div>
    ))}
  </div>
</div>
<div className="py-3"></div>

{/* Why Choose Us */}
<div className="container my-5 text-center">
  <h2 className="mb-4 fw-bold">Why Choose Us?</h2>
  <div className="row justify-content-center g-4">
    {/* First Row */}
    <div className="col-md-4">
      <i className="bi bi-shield-lock fs-1 text-danger"></i>
      <h5 className="mt-2">Safe & Secure</h5>
    </div>
    <div className="col-md-4">
      <i className="bi bi-cash fs-1 text-danger"></i>
      <h5 className="mt-2">Affordable Pricing</h5>
    </div>
    <div className="col-md-4">
      <i className="bi bi-bus-front fs-1 text-danger"></i>
      <h5 className="mt-2">Comfortable Travel</h5>
    </div>

    {/* Second Row */}
    <div className="col-md-4">
      <i className="bi bi-clock fs-1 text-danger"></i>
      <h5 className="mt-2">On-Time Service</h5>
    </div>
    <div className="col-md-4">
      <i className="bi bi-headset fs-1 text-danger"></i>
      <h5 className="mt-2">24/7 Support</h5>
    </div>
    <div className="col-md-4">
      <i className="bi bi-wifi fs-1 text-danger"></i>
      <h5 className="mt-2">Free Wi-Fi</h5>
    </div>
  </div>
</div>

{/* Add Extra Space */}
<div className="py-3"></div>

{/* Customer Reviews */}
<div className="container my-5">
  <h2 className="text-center mb-4 fw-bold">Customer Reviews</h2>
  <div className="row g-4">
    {[
      { name: "Amit Sharma", review: "Great service! Very punctual and clean buses.", rating: 5 },
      { name: "Priya Desai", review: "Very comfortable journey. The seats were super comfy!", rating: 4 },
      { name: "Ravi Verma", review: "Affordable prices and on-time service. Highly recommended!", rating: 5 },
      { name: "Neha Gupta", review: "Smooth booking process and friendly staff.", rating: 4 },
      { name: "Vikas Patel", review: "Bus was well-maintained. Will book again!", rating: 5 },
      { name: "Sneha Kulkarni", review: "Nice experience, but AC was not working properly.", rating: 3 }
    ].map((item, index) => (
      <div className="col-md-4" key={index}>
        <div className="card p-4 shadow-sm">
          <div className="d-flex align-items-center mb-2">
            <div className="me-3">
              {/* User Icon */}
              <i className="bi bi-person-circle" style={{ fontSize: "40px", color: "#555" }}></i>
            </div>
            <div>
              <h6 className="mb-0">{item.name}</h6>
              {/* Star Rating */}
              <div>
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} style={{ color: i < item.rating ? "#FFD700" : "#ddd" }}>★</span>
                ))}
              </div>
            </div>
          </div>
          <p className="text-muted">"{item.review}"</p>
        </div>
      </div>
    ))}
  </div>
</div>

{/* Add Extra Space */}
<div className="py-3"></div>

      {/* FAQs Section */}
      <div id="faqs" className="container my-5">
        <h2 className="text-center mb-4">Frequently Asked Questions</h2>
        <div className="accordion" id="faqAccordion">
          {[ 
            { question: "How do I book a ticket?", answer: "Book through our website by selecting your route and travel date." },
            { question: "What is the cancellation policy?", answer: "Tickets can be canceled up to 24 hours before departure." },
            { question: "Are pets allowed on board?", answer: "No, we currently do not allow pets on our buses." },
            { question: "Do you provide discounts for group bookings?", answer: "Yes, contact us for special group discounts." },
            { question: "How can I contact customer support?", answer: "Reach us via phone or email mentioned in the Contact section." }
          ].map((faq, index) => (
            <div className="accordion-item" key={index}>
              <h2 className="accordion-header">
                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target={`#faq${index}`}>
                  {faq.question}
                </button>
              </h2>
              <div id={`faq${index}`} className="accordion-collapse collapse">
                <div className="accordion-body">{faq.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

{/* Add Extra Space */}
<div className="py-3"></div>
      {/* Contact Us */}
      <div id="contact" className="container my-5 text-center">
        <h2 className="mb-4">Need Help?</h2>
        <h5>Call Us: +91 98765 43210</h5>
        <p>Email: support@saptashrungitravels.com</p>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-4" style={{ minHeight: "200px", overflow: "hidden" }}>
        <p>© 2025 Saptashrungi Tours & Travels. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;