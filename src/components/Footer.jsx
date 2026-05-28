import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-main">

        <div className="footer-brand">
          <h3 className="footer-logo">Medico<span>Tourism</span></h3>
          <p className="footer-tagline">
            World-class healthcare, personally guided. Concierge medical journeys to India's most trusted hospitals.
          </p>
          <div className="footer-socials">
            <a href="#" className="social-btn">f</a>
            <a href="#" className="social-btn">in</a>
            <a href="#" className="social-btn">li</a>
            <a href="#" className="social-btn">▶</a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-col-title">QUICK LINKS</h4>
          <ul>
            <li><a href="#">Specialties</a></li>
            <li><a href="#">Hospitals</a></li>
            <li><a href="#">Doctors</a></li>
            <li><a href="#">How It Works</a></li>
            <li><a href="#">Patient Stories</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-col-title">TOP PROCEDURES</h4>
          <ul>
            <li><a href="#">Cardiac Bypass (CABG)</a></li>
            <li><a href="#">Knee Replacement</a></li>
            <li><a href="#">Liver Transplant</a></li>
            <li><a href="#">Bone Marrow Transplant</a></li>
            <li><a href="#">Spine Surgery</a></li>
            <li><a href="#">IVF Treatment</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-col-title">CONTACT</h4>
          <ul className="footer-contact">
            <li>
              <span className="contact-icon">📍</span>
              12 Concierge Avenue, New Delhi 110001, India
            </li>
            <li>
              <span className="contact-icon">📞</span>
              +91 12345 67890
            </li>
            <li>
              <span className="contact-icon">✉</span>
              care@medicotourism.com
            </li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 MedicoTourism. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms</a>
          <a href="#">Medical Disclaimer</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;