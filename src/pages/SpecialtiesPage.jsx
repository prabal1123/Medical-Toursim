import { Link } from 'react-router-dom';
import specialties from '../data/specialties';
import '../styles/SpecialtiesPage.css';

const SpecialtiesPage = () => {
  return (
    <div className="sp-page">
      <div className="sp-hero">
        <p className="sp-tag">CENTRES OF EXCELLENCE</p>
        <h1 className="sp-title">Medical Specialties</h1>
        <p className="sp-subtitle">
          Curated programmes across the disciplines where India consistently sets the global standard for outcomes and access.
        </p>
      </div>

      <div className="sp-body">
        <div className="sp-grid">
          {specialties.map((s) => (
            <div className="sp-card" key={s.slug}>
              <span className="sp-icon">{s.icon}</span>
              <h3 className="sp-name">{s.title}</h3>
              <p className="sp-desc">{s.tagline}</p>
              <Link to={`/specialties/${s.slug}`} className="sp-link">Explore →</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpecialtiesPage;