export default function NewsCard({ title, description, date, image }) {
  return (
    <article className="card">
      <div className="card-img"><img src={image} alt="" /></div>
      <small className="muted">{date}</small>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}
