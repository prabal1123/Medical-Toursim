import { useNavigate } from 'react-router-dom';
import '../styles/Doctors.css';
import doctor1 from '../assets/doctor-1.jpg';
import doctor2 from '../assets/doctor-2.jpg';
import doctor3 from '../assets/doctor-3.jpg';
import doctor4 from '../assets/doctor-4.jpg';

const doctors = [
  {
    image: doctor1,
    slug: 'dr-arjun-mehta',
    name: 'Dr. Arjun Mehta',
    specialty: 'CARDIOTHORACIC SURGERY',
    hospital: 'Apex Specialty Hospital',
    experience: '28 years experience',
  },
  {
    image: doctor2,
    slug: 'dr-priya-rao',
    name: 'Dr. Priya Rao',
    specialty: 'MEDICAL ONCOLOGY',
    hospital: 'Meridian Medical City',
    experience: '19 years experience',
  },
  {
    image: doctor3,
    slug: 'dr-rohit-shah',
    name: 'Dr. Rohit Shah',
    specialty: 'ORTHOPEDIC SURGERY',
    hospital: 'Serene International Hospital',
    experience: '22 years experience',
  },
  {
    image: doctor4,
    slug: 'dr-anita-iyer',
    name: 'Dr. Anita Iyer',
    specialty: 'NEUROLOGY',
    hospital: 'Meridian Medical City',
    experience: '25 years experience',
  },
];

const Doctors = () => {
  const navigate = useNavigate();

  return (
    <section className="doctors">
      <div className="doctors-header">
        <p className="doctors-tag">SPECIALISTS</p>
        <h2 className="doctors-title">Featured Doctors</h2>
        <p className="doctors-subtitle">
          Two decades of experience, internationally trained, and rigorously vetted by our medical board.
        </p>
        <div className="doctors-divider" />
      </div>
      <div className="doctors-grid">
        {doctors.map((doc, i) => (
          <div className="doctor-card" key={i}>
            <div className="doctor-img-wrap">
              <img src={doc.image} alt={doc.name} className="doctor-img" />
            </div>
            <h3 className="doctor-name">{doc.name}</h3>
            <p className="doctor-specialty">{doc.specialty}</p>
            <p className="doctor-hospital">{doc.hospital}</p>
            <p className="doctor-experience">{doc.experience}</p>
            <button
              className="doctor-btn"
              onClick={() => navigate(`/doctors/${doc.slug}`)}
            >
              Book Consultation
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Doctors;