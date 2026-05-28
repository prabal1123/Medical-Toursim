import '../styles/Hero.css';
import heroImage from '../assets/hero-doctor-patient.jpg';
import QuoteForm from './QuoteForm';

const Hero = () => {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="hero-overlay" />

      <div className="hero-content">
        <div className="hero-left">
          <p className="hero-tagline">A CONCIERGE MEDICAL JOURNEY</p>
          <h1 className="hero-heading">
            World-Class <br /> Healthcare.<br />
            <span className="hero-heading-italic">Personally Guided.</span>
          </h1>
          <p className="hero-subtext">
            From your first consultation to your safe return home,
            MedicoTourism connects you with India's most accomplished
            surgeons and JCI-accredited hospitals — with the warmth of a
            private host.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Get Your Free Quote →</button>
            <button className="btn-secondary">See how it works</button>
          </div>
          <div className="hero-badges">
            <span className="badge">🛡 JCI & NABH accredited partners</span>
            <span className="badge">🏅 18+ years coordinating care</span>
          </div>
        </div>

        <QuoteForm />
      </div>
    </section>
  );
};

export default Hero;