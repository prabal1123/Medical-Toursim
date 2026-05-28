import '../styles/CTA.css';
import QuoteForm from './QuoteForm';

const CTA = () => {
  return (
    <section className="cta">
      <div className="cta-left">
        <p className="cta-tag">WE'RE HERE, WHENEVER YOU'RE READY</p>
        <h2 className="cta-title">Start your healing journey today.</h2>
        <p className="cta-desc">
          A free, no-obligation consultation with a senior patient advisor.
          We'll listen first, then offer options — never pressure.
        </p>
        <div className="cta-buttons">
          <button className="cta-btn-whatsapp">Chat on WhatsApp</button>
          <button className="cta-btn-call">Call +91 12345 67890</button>
        </div>
      </div>

      <div className="cta-right">
        <QuoteForm />
      </div>
    </section>
  );
};

export default CTA;