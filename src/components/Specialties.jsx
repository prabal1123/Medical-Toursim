import { Link } from 'react-router-dom';
import '../styles/Specialties.css';

const specialties = [
  { icon: '🫀', title: 'Cardiology', desc: 'Bypass, valve & rhythm care from globally trained surgeons.' },
  { icon: '📈', title: 'Oncology', desc: 'Targeted, immuno- and proton therapies in JCI-accredited cancer centres.' },
  { icon: '🦴', title: 'Orthopedics', desc: 'Robotic joint replacement and minimally invasive spine surgery.' },
  { icon: '🧠', title: 'Neurology & Spine', desc: 'Brain tumour, stroke and complex spinal procedures.' },
  { icon: '🩺', title: 'Organ Transplant', desc: 'Liver, kidney and bone marrow transplant programmes.' },
  { icon: '🌿', title: 'Fertility & IVF', desc: 'World-class IVF, ICSI and surrogacy support.' },
  { icon: '✨', title: 'Cosmetic Surgery', desc: 'Aesthetic and reconstructive procedures with discreet recovery.', highlight: true },
  { icon: '⚖️', title: 'Bariatric Surgery', desc: 'Sleeve and bypass weight-loss procedures with lifestyle care.' },
];

const Specialties = () => {
  return (
    <section className="specialties">
      <div className="specialties-header">
        <p className="specialties-tag">CENTRES OF EXCELLENCE</p>
        <h2 className="specialties-title">Specialties</h2>
        <p className="specialties-subtitle">
          Curated programmes across the disciplines where India sets the global standard.
        </p>
        <div className="specialties-divider" />
      </div>

      <div className="specialties-grid">
        {specialties.map((s, i) => (
          <div className={`specialty-card ${s.highlight ? 'highlight' : ''}`} key={i}>
            <span className="specialty-icon">{s.icon}</span>
            <h3 className="specialty-name">{s.title}</h3>
            <p className="specialty-desc">{s.desc}</p>
            {s.highlight && <a href="#" className="specialty-link">Explore →</a>}
          </div>
        ))}
      </div>

      <div className="specialties-footer">
        <Link to="/specialties" className="view-all-btn">View All Specialties →</Link>
      </div>
    </section>
  );
};

export default Specialties;