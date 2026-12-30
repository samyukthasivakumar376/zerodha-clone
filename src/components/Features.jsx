import Card from "./Card";
import { features } from "../data/content";

function Features() {
  return (
    <section className="section" id="pricing">
      <div className="container">
        <h2 className="section-title">Why invest with us</h2>
        <p className="section-sub">
          Simple, transparent and built for every kind of investor.
        </p>
        <div className="card-grid">
          {features.map((f) => (
            <Card key={f.title} icon={f.icon} title={f.title} text={f.text} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
