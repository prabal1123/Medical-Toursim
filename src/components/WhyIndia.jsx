import '../styles/WhyIndia.css';

const procedures = [
  { name: 'Heart Bypass (CABG)', india: '$6,500', abroad: '$78,000' },
  { name: 'Knee Replacement (per knee)', india: '$5,200', abroad: '$48,000' },
  { name: 'Liver Transplant', india: '$38,000', abroad: '$320,000' },
  { name: 'Spinal Fusion', india: '$8,500', abroad: '$62,000' },
  { name: 'IVF Cycle', india: '$3,200', abroad: '$22,000' },
];

const WhyIndia = () => {
  return (
    <section className="why-india">
      <div className="why-left">
        <p className="why-tag">A TRANSPARENT CONVERSATION</p>
        <h2 className="why-title">Why Patients Choose India.</h2>
        <p className="why-desc">
          The same surgeons, the same implants, the same protocols — at
          a fraction of the cost. Every estimate is itemised and shared in
          writing before you decide.
        </p>
        <div className="why-divider" />
        <p className="why-footnote">
          Indicative prices including surgery, hospital stay, and standard
          implants. Excludes travel & accommodation. USA prices per FAIR
          Health, 2025.
        </p>
      </div>

      <div className="why-right">
        <table className="why-table">
          <thead>
            <tr>
              <th className="col-procedure">PROCEDURE</th>
              <th className="col-india">INDIA</th>
              <th className="col-abroad">USA / UK</th>
            </tr>
          </thead>
          <tbody>
            {procedures.map((p, i) => (
              <tr key={i}>
                <td className="td-name">{p.name}</td>
                <td className="td-india">{p.india}</td>
                <td className="td-abroad">{p.abroad}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default WhyIndia;