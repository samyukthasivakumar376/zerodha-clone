import { stats } from "../data/content";

function Stats() {
  return (
    <section className="stats" id="about">
      <div className="container stats-grid">
        {stats.map((item) => (
          <div className="stat" key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;
