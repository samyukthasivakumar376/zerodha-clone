// Module 3: reusable card component
function Card({ icon, title, text }) {
  return (
    <article className="card">
      {icon && <div className="card-icon">{icon}</div>}
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

export default Card;
