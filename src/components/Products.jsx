import Card from "./Card";
import { products } from "../data/content";

function Products() {
  return (
    <section className="section section-soft" id="products">
      <div className="container">
        <h2 className="section-title">Our products</h2>
        <p className="section-sub">
          Sleek, modern and intuitive tools for your investing journey.
        </p>
        <div className="card-grid card-grid-4">
          {products.map((p) => (
            <Card key={p.name} title={p.name} text={p.text} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;
