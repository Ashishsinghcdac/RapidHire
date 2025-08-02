import React from 'react';

const Footer = () => {
  return (
    <footer
      className="text-dark py-3 w-100 shadow"
      style={{ backgroundColor: "#c6c3d5", position: "relative", left: 0, bottom: 0 }}
    >
      <div className="container-fluid px-4">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
          <span className="mb-2 mb-md-0 fw-bold">&copy; 2025 Rapid Hire</span>
          <div>
            <a href="/" className="mx-2 text-dark" title="Home">
              <i className="bi bi-house"></i>
            </a>
            <a
              href="https://www.instagram.com"
              className="mx-2 text-dark"
              target="_blank"
              rel="noopener noreferrer"
              title="Instagram"
            >
              <i className="bi bi-instagram"></i>
            </a>
            <a
              href="https://www.facebook.com"
              className="mx-2 text-dark"
              target="_blank"
              rel="noopener noreferrer"
              title="Facebook"
            >
              <i className="bi bi-facebook"></i>
            </a>
            <a
              href="https://www.twitter.com"
              className="mx-2 text-dark"
              target="_blank"
              rel="noopener noreferrer"
              title="X"
            >
              <i className="bi bi-twitter-x"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;