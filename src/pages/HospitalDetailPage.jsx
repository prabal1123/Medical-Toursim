import { useParams, useNavigate } from 'react-router-dom';
import hospitals from '../data/hospitals';
import '../styles/HospitalDetailPage.css';

const HospitalDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const hospital = hospitals.find((h) => h.slug === slug);

  if (!hospital) {
    return (
      <div className="hdp-not-found">
        <h2>Hospital not found</h2>
        <button onClick={() => navigate('/')}>Go Home</button>
      </div>
    );
  }

  return (
    <>
      {/* ── Hero ── */}
      <section className="hdp-hero">
        <div className="hdp-hero-left">
          <p className="hdp-accreditation">🏅 {hospital.accreditation}</p>
          <h1 className="hdp-name">{hospital.name}</h1>
          <p className="hdp-meta">
            📍 {hospital.location} · Est. {hospital.established} · {hospital.beds} beds
          </p>
          <p className="hdp-tagline">{hospital.tagline}</p>
        </div>
        <div className="hdp-hero-right">
          <img src={hospital.image} alt={hospital.name} className="hdp-hero-img" />
        </div>
      </section>

      {/* ── Body ── */}
      <section className="hdp-body">
        <div className="hdp-body-left">

          {/* Facilities */}
          <div className="hdp-section">
            <h2 className="hdp-section-title">Facilities & accreditations</h2>
            <div className="hdp-divider" />
            <div className="hdp-facilities-grid">
              {hospital.facilities.map((f, i) => (
                <div className="hdp-facility-item" key={i}>
                  <span className="hdp-check">✓</span> {f}
                </div>
              ))}
            </div>
          </div>

          {/* Specialties */}
          <div className="hdp-section">
            <h2 className="hdp-section-title">Specialties offered</h2>
            <div className="hdp-divider" />
            <div className="hdp-specialties">
              {hospital.specialties.map((s, i) => (
                <span className="hdp-specialty-tag" key={i}>{s}</span>
              ))}
            </div>
          </div>

          {/* Doctors */}
          <div className="hdp-section">
            <h2 className="hdp-section-title">Doctors at this hospital</h2>
            <div className="hdp-divider" />
            <div className="hdp-doctors">
              {hospital.doctors.map((d, i) => (
                <div className="hdp-doctor-card" key={i}>
                  <div className="hdp-doctor-avatar">{d.name.charAt(3)}</div>
                  <div>
                    <p className="hdp-doctor-name">{d.name}</p>
                    <p className="hdp-doctor-role">{d.role}</p>
                    <p className="hdp-doctor-exp">{d.exp} experience</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ── Sidebar Form ── */}
        <div className="hdp-sidebar">
          <p className="hdp-form-tag">FREE · CONFIDENTIAL</p>
          <h3 className="hdp-form-title">Request a medical opinion</h3>
          <p className="hdp-form-sub">A coordinator will reach out within one business hour.</p>

          <label className="hdp-label">FULL NAME</label>
          <input className="hdp-input" type="text" placeholder="Your name" />

          <div className="hdp-row">
            <div className="hdp-col">
              <label className="hdp-label">COUNTRY</label>
              <select className="hdp-input">
                <option>Select</option>
                <option>Bangladesh</option>
                <option>Nigeria</option>
                <option>Kenya</option>
                <option>UAE</option>
                <option>UK</option>
                <option>USA</option>
                <option>Other</option>
              </select>
            </div>
            <div className="hdp-col">
              <label className="hdp-label">PHONE</label>
              <input className="hdp-input" type="tel" placeholder="+1 555 0100" />
            </div>
          </div>

          <label className="hdp-label">MEDICAL CONDITION</label>
          <textarea
            className="hdp-input hdp-textarea"
            placeholder="Briefly describe the condition or procedure of interest"
          />

          <div className="hdp-upload">
            <span>⬆ Upload medical reports (optional)</span>
            <span className="hdp-upload-hint">PDF · JPG · max 25MB</span>
          </div>

          <button className="hdp-submit" onClick={() => alert('Request submitted!')}>
            Request Opinion
          </button>
        </div>
      </section>
    </>
  );
};

export default HospitalDetailPage;