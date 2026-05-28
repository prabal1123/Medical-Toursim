import { useParams, Link } from 'react-router-dom';
import specialties from '../data/specialties';
import QuoteForm from '../components/QuoteForm';
import '../styles/SpecialtyDetailPage.css';

const SpecialtyDetailPage = () => {
  const { slug } = useParams();
  const specialty = specialties.find(s => s.slug === slug);

  if (!specialty) {
    return (
      <div className="sdp-notfound">
        <h2>Specialty not found.</h2>
        <Link to="/specialties">← Back to Specialties</Link>
      </div>
    );
  }

  return (
    <div className="sdp-page">

      {/* Dark Hero */}
      <div className="sdp-hero">
        <p className="sdp-tag">SPECIALTY</p>
        <h1 className="sdp-title">{specialty.title}</h1>
        <p className="sdp-tagline">{specialty.tagline}</p>
      </div>

      {/* Main content + sticky form */}
      <div className="sdp-body">
        <div className="sdp-left">

          {/* About */}
          <div className="sdp-section">
            <h2 className="sdp-section-title">About this programme</h2>
            <div className="sdp-section-line" />
            <p className="sdp-about">{specialty.about}</p>
            <div className="sdp-features">
              {specialty.features.map((f, i) => (
                <div className="sdp-feature" key={i}>
                  <span className="sdp-check">✓</span>
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Cost ranges */}
          <div className="sdp-section">
            <h2 className="sdp-section-title">Indicative cost ranges</h2>
            <div className="sdp-section-line" />
            <div className="sdp-costs">
              {specialty.costs.map((c, i) => (
                <div className="sdp-cost-row" key={i}>
                  <span className="sdp-cost-name">{c.procedure}</span>
                  <span className="sdp-cost-range">{c.range}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top hospitals */}
          <div className="sdp-section">
            <h2 className="sdp-section-title">Top hospitals</h2>
            <div className="sdp-section-line" />
            <div className="sdp-hospitals">
              {specialty.hospitals.map((h, i) => (
                <div className="sdp-hospital-card" key={i}>
                  <img src={h.image} alt={h.name} className="sdp-hospital-img" />
                  <p className="sdp-hospital-acc">{h.accreditation}</p>
                  <h4 className="sdp-hospital-name">{h.name}</h4>
                  <p className="sdp-hospital-city">{h.city}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Specialists */}
          <div className="sdp-section">
            <h2 className="sdp-section-title">Specialists</h2>
            <div className="sdp-section-line" />
            <div className="sdp-doctors">
              {specialty.doctors.map((d, i) => (
                <div className="sdp-doctor-card" key={i}>
                  <img src={d.image} alt={d.name} className="sdp-doctor-img" />
                  <h4 className="sdp-doctor-name">{d.name}</h4>
                  <p className="sdp-doctor-spec">{d.specialty}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Sticky quote form */}
        <div className="sdp-right">
          <div className="sdp-form-sticky">
            <QuoteForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialtyDetailPage;