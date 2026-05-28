import { useParams, useNavigate } from 'react-router-dom';
import doctors from '../data/doctor';   // ← from dedicated file, not hospitals
import '../styles/DoctorDetailPage.css';

const DoctorDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const doctor = doctors.find((d) => d.slug === slug);

  if (!doctor) {
    return (
      <div className="ddp-not-found">
        <h2>Doctor not found</h2>
        <button onClick={() => navigate('/')}>Go Home</button>
      </div>
    );
  }

  return (
    <>
      <section className="ddp-hero">
        <div className="ddp-hero-inner">
          <div className="ddp-img-wrap">
            <img src={doctor.image} alt={doctor.name} className="ddp-img" />
          </div>
          <p className="ddp-role-tag">{doctor.role.toUpperCase()}</p>
          <h1 className="ddp-name">{doctor.name}</h1>
          <p className="ddp-meta">{doctor.hospital} · {doctor.experience} of experience</p>
          <p className="ddp-tagline">{doctor.tagline}</p>
        </div>
      </section>

      <section className="ddp-body">
        <div className="ddp-body-left">

          <div className="ddp-section">
            <div className="ddp-section-head">
              <span className="ddp-icon">🎓</span>
              <h2 className="ddp-section-title">Qualifications</h2>
            </div>
            <ul className="ddp-list">
              {doctor.qualifications.map((q, i) => <li key={i}>{q}</li>)}
            </ul>
          </div>

          <div className="ddp-section">
            <div className="ddp-section-head">
              <span className="ddp-icon">🏅</span>
              <h2 className="ddp-section-title">Recognitions</h2>
            </div>
            <ul className="ddp-list">
              {doctor.recognitions.map((r, i) => <li key={i}>{r}</li>)}
            </ul>
          </div>

          <div className="ddp-section">
            <div className="ddp-section-head">
              <span className="ddp-icon">🌐</span>
              <h2 className="ddp-section-title">Languages</h2>
            </div>
            <p className="ddp-languages">{doctor.languages}</p>
          </div>

        </div>

        <div className="ddp-sidebar">
          <p className="ddp-form-tag">FREE · CONFIDENTIAL</p>
          <h3 className="ddp-form-title">Request a medical opinion</h3>
          <p className="ddp-form-sub">A coordinator will reach out within one business hour.</p>

          <label className="ddp-label">FULL NAME</label>
          <input className="ddp-input" type="text" placeholder="Your name" />

          <div className="ddp-row">
            <div className="ddp-col">
              <label className="ddp-label">COUNTRY</label>
              <select className="ddp-input">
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
            <div className="ddp-col">
              <label className="ddp-label">PHONE</label>
              <input className="ddp-input" type="tel" placeholder="+1 555 0100" />
            </div>
          </div>

          <label className="ddp-label">MEDICAL CONDITION</label>
          <textarea
            className="ddp-input ddp-textarea"
            placeholder="Briefly describe the condition or procedure of interest"
          />

          <div className="ddp-upload">
            <span>⬆ Upload medical reports (optional)</span>
            <span className="ddp-upload-hint">PDF · JPG · max 25MB</span>
          </div>

          <button className="ddp-submit">Request Free Quote</button>
        </div>
      </section>
    </>
  );
};

export default DoctorDetailPage;