import '../styles/PatientStories.css';
import patient1 from '../assets/patient-1.jpg';
import patient2 from '../assets/patient-2.jpg';
import patient3 from '../assets/patient-3.jpg';

const stories = [
  {
    image: patient1,
    name: 'Daniel Okafor',
    country: '🇳🇬 Nigeria',
    procedure: 'HEART BYPASS',
    quote: '"From my first email to the day I flew home, every step felt personal. I owe my heart to this team."',
  },
  {
    image: patient2,
    name: 'Layla Hassan',
    country: '🇦🇪 UAE',
    procedure: 'KNEE REPLACEMENT',
    quote: '"I expected a hospital. I found a sanctuary. I\'m walking pain-free for the first time in nine years."',
  },
  {
    image: patient3,
    name: 'Edward Whitcombe',
    country: '🇬🇧 United Kingdom',
    procedure: 'SPINAL FUSION',
    quote: '"World-class surgery at a fraction of UK private cost — and the warmth of family throughout."',
  },
];

const PatientStories = () => {
  return (
    <section className="patient-stories">
      <div className="ps-header">
        <p className="ps-tag">IN THEIR WORDS</p>
        <h2 className="ps-title">Patient Stories</h2>
        <p className="ps-subtitle">Real journeys from the people who have entrusted us with their care.</p>
        <div className="ps-divider" />
      </div>

      <div className="ps-grid">
        {stories.map((s, i) => (
          <div className="ps-card" key={i}>
            <div className="ps-img-wrap">
              <img src={s.image} alt={s.name} className="ps-img" />
              <button className="ps-play">
                <span className="ps-play-icon">▶</span>
              </button>
            </div>
            <div className="ps-info">
              <div className="ps-name-row">
                <h3 className="ps-name">{s.name}</h3>
                <span className="ps-country">{s.country}</span>
              </div>
              <p className="ps-procedure">{s.procedure}</p>
              <p className="ps-quote">{s.quote}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PatientStories;