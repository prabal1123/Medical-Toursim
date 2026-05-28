import '../styles/Stats.css';

const stats = [
  { number: '42,000+', label: 'PATIENTS TREATED' },
  { number: '85', label: 'COUNTRIES SERVED' },
  { number: '18', label: 'YEARS OF EXPERIENCE' },
  { number: '120+', label: 'PARTNER HOSPITALS' },
];

const Stats = () => {
  return (
    <section className="stats">
      {stats.map((stat, index) => (
        <div className="stat-item" key={index}>
          <h2 className="stat-number">{stat.number}</h2>
          <p className="stat-label">{stat.label}</p>
        </div>
      ))}
    </section>
  );
};

export default Stats;