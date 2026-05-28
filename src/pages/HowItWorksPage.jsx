import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/HowItWorksPage.css';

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

const HowItWorksPage = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero banner — matches image 1 */}
      <section className="hiwp-hero">
        <p className="hiwp-tag">THE JOURNEY</p>
        <h1 className="hiwp-title">How It Works</h1>
        <p className="hiwp-subtitle">
          The same six steps for every patient — adapted with quiet care to each family.
        </p>
      </section>

      {/* Steps detail — matches image 3 */}
      <section className="hiwp-steps">
        {steps.map((step) => (
          <div className="hiwp-step" key={step.number}>
            <div className="hiwp-step-left">
              <div className="hiwp-circle">{step.number}</div>
              <div className="hiwp-connector" />
            </div>
            <div className="hiwp-step-right">
              <h2 className="hiwp-step-title">{step.title}</h2>
              <p className="hiwp-step-desc">{step.desc}</p>
              <ul className="hiwp-bullets">
                {step.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}

        <div className="hiwp-cta">
          <button className="hiwp-btn" onClick={() => navigate('/get-free-quote')}>
            Get Free Quote
          </button>
        </div>
      </section>
    </>
  );
};

export default HowItWorksPage;