import React from 'react';
import { useNavigate } from 'react-router-dom';

const Help = () => {
  const navigate = useNavigate();

  return (
    <div className="min-vh-100 bg-light py-5">
      <div className="container">
        {/* Header Section */}
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold text-danger mb-3">
            How Can We Help You?
          </h1>
          <p className="lead text-muted">
            We're here to help and answer any question you might have
          </p>
          <button
            className="btn btn-link text-danger text-decoration-none"
            onClick={() => navigate(-1)}
          >
            <i className="bi bi-arrow-left"></i> Back to Home
          </button>
        </div>

        {/* Contact Cards */}
        <div className="row g-4 justify-content-center">
          {/* Direct Contact Section */}
          <div className="col-md-6">
            <div className="bg-white rounded-4 shadow-sm p-4 h-100 position-relative overflow-hidden">
              <div className="position-absolute top-0 end-0 mt-3 me-3">
                <i className="bi bi-headset text-danger opacity-25" style={{ fontSize: '4rem' }}></i>
              </div>
              <h3 className="fw-bold mb-4">Contact Us Directly</h3>

              {/* Phone */}
              <div className="mb-4">
                <div className="d-flex align-items-center mb-2">
                  <div className="bg-danger bg-opacity-10 rounded-circle p-2 me-3">
                    <i className="bi bi-telephone-fill text-danger"></i>
                  </div>
                  <h5 className="mb-0">Phone Support</h5>
                </div>
                <p className="text-muted mb-2">Available 9:00 AM - 9:00 PM</p>
                <a href="tel:+919876543210" className="text-danger text-decoration-none fw-semibold">
                +91 99233 16479
                </a>
              </div>

              {/* Email */}
              <div className="mb-4">
                <div className="d-flex align-items-center mb-2">
                  <div className="bg-danger bg-opacity-10 rounded-circle p-2 me-3">
                    <i className="bi bi-envelope-fill text-danger"></i>
                  </div>
                  <h5 className="mb-0">Email Support</h5>
                </div>
                <p className="text-muted mb-2">Response within 24 hours</p>
                <a href="mailto:support@saptashrungi.com" className="text-danger text-decoration-none fw-semibold">
                  support@saptashrungi.com
                </a>
              </div>

              {/* Location */}
              <div>
                <div className="d-flex align-items-center mb-2">
                  <div className="bg-danger bg-opacity-10 rounded-circle p-2 me-3">
                    <i className="bi bi-geo-alt-fill text-danger"></i>
                  </div>
                  <h5 className="mb-0">Visit Our Office</h5>
                </div>
                <p className="text-muted mb-2">Main Office</p>
                <address className="mb-0 text-dark">
                Navnath nagar,<br />
                Old astagaon rod,<br />
                Rahata, shirdi- 423107
                </address>
              </div>
            </div>
          </div>

          {/* Connect Section */}
          <div className="col-md-6">
            <div className="bg-white rounded-4 shadow-sm p-4 h-100 position-relative overflow-hidden">
              <div className="position-absolute top-0 end-0 mt-3 me-3">
                <i className="bi bi-share text-danger opacity-25" style={{ fontSize: '4rem' }}></i>
              </div>
              <h3 className="fw-bold mb-4">Connect With Us</h3>

              <div className="mb-4">
                <p className="text-muted">
                  Stay connected with us on social media for updates, offers, and more!
                </p>
              </div>

              {/* Social Media Links */}
              <div className="d-flex flex-column gap-3">
                <a href="/home" className="btn btn-light text-start d-flex align-items-center">
                  <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3">
                    <i className="bi bi-facebook text-primary"></i>
                  </div>
                  <span className="flex-grow-1">Follow us on Facebook</span>
                  <i className="bi bi-arrow-right text-muted"></i>
                </a>

                <a href="/home" className="btn btn-light text-start d-flex align-items-center">
                  <div className="bg-info bg-opacity-10 rounded-circle p-2 me-3">
                    <i className="bi bi-twitter text-info"></i>
                  </div>
                  <span className="flex-grow-1">Follow us on Twitter</span>
                  <i className="bi bi-arrow-right text-muted"></i>
                </a>

                <a href="/home" className="btn btn-light text-start d-flex align-items-center">
                  <div className="bg-danger bg-opacity-10 rounded-circle p-2 me-3">
                    <i className="bi bi-instagram text-danger"></i>
                  </div>
                  <span className="flex-grow-1">Follow us on Instagram</span>
                  <i className="bi bi-arrow-right text-muted"></i>
                </a>

                <a
                  href="https://wa.me/919923316479?text=Hello%2C%20I%20want%20to%20talk%20about..."
                  className="btn btn-light text-start d-flex align-items-center"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="bg-success bg-opacity-10 rounded-circle p-2 me-3">
                    <i className="bi bi-whatsapp text-success"></i>
                  </div>
                  <span className="flex-grow-1">Connect on WhatsApp</span>
                  <i className="bi bi-arrow-right text-muted"></i>
                </a>

              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-5">
          <p className="text-muted">
            Available 24/7 for emergency support
            <br />
            Regular support hours: Monday to Sunday, 9:00 AM - 9:00 PM
          </p>
        </div>
      </div>
    </div>
  );
};

export default Help; 