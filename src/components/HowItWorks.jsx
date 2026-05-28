import '../styles/HowItWorks.css';
import { useNavigate } from 'react-router-dom';

const steps = [
  {
    number: '01',
    title: 'Share Reports',
    desc: 'Securely upload your medical history. Our coordinator reviews within hours.',
    bullets: [
      'Securely upload reports, scans and prescriptions via our encrypted portal or WhatsApp.',
      'A senior coordinator reviews within hours and may request additional context to brief the medical board.',
    ],
  },
  {
    number: '02',
    title: 'Get Medical Opinion',
    desc: 'Receive a written opinion and treatment plan from a panel of specialists.',
    bullets: [
      'A panel of specialists (often across two hospitals) prepares a written second opinion.',
      'You receive a clear treatment plan, expected duration of stay, and an itemised cost estimate.',
    ],
  },
  {
    number: '03',
    title: 'Plan Your Travel',
    desc: 'We arrange appointments, accommodation and airport transfers end-to-end.',
    bullets: [
      'We help you compare hospital options, choose dates, and book hospital-adjacent accommodation.',
      'Travel insurance, currency and SIM cards are arranged through trusted partners.',
    ],
  },
  {
    number: '04',
    title: 'Visa Support',
    desc: 'Complimentary medical visa invitation and document assistance.',
    bullets: [
      'We issue a medical visa invitation letter and guide you through the embassy paperwork.',
      'Companions on attendant visas are supported in the same flow.',
    ],
  },
  {
    number: '05',
    title: 'Treatment in India',
    desc: 'A dedicated case manager stays with you through every appointment.',
    bullets: [
      'Airport pickup, hospital admission, and a dedicated case manager throughout your stay.',
      'Daily updates to family back home in their language of choice.',
    ],
  },
  {
    number: '06',
    title: 'Follow-up Care',
    desc: 'Tele-consultations and reports shared with your home physician after return.',
    bullets: [
      'Tele-consultations at 7 days, 30 days, 90 days and one year post-discharge.',
      'Reports shared securely with your physician at home in their preferred format.',
    ],
  },
];

const HowItWorks = () => {
    const navigate = useNavigate();
  return (
    <section className="how-it-works">
      <div className="hiw-header">
        <p className="hiw-tag">THE JOURNEY</p>
        <h2 className="hiw-title">How It Works</h2>
        <p className="hiw-subtitle">A six-step concierge process designed for stressed minds and busy families.</p>
        <div className="hiw-divider" />
      </div>

      {/* Timeline row */}
      <div className="hiw-timeline">
        {steps.map((step, index) => (
          <div className="hiw-step" key={index}>
            <div className="hiw-circle">{step.number}</div>
            {index < steps.length - 1 && <div className="hiw-line" />}
          </div>
        ))}
      </div>

      {/* Labels row */}
      <div className="hiw-labels">
        {steps.map((step, index) => (
          <div className="hiw-label" key={index}>
            <h3 className="hiw-step-title">{step.title}</h3>
            <p className="hiw-step-desc">{step.desc}</p>
          </div>
        ))}
      </div>

      <div className="hiw-footer">
        <button className="hiw-btn" onClick={() => navigate('/how-it-works')}>
          See the full journey
        </button>
      </div>
    </section>
  );
};

export default HowItWorks;