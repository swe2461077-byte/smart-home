import { Link, useParams } from "react-router-dom";
import { info } from "../data/info";

export default function InfoPage() {
  const page = info[useParams().slug];
  if (!page) {
    return (
      <section className="section">
        <h1>Хуудас олдсонгүй</h1>
        <Link to="/">Нүүр хуудас руу буцах</Link>
      </section>
    );
  }
  return (
    <section className="section">
      <h1>{page.title}</h1>
      <p className="lead">{page.intro}</p>
      <div className="grid">
        {page.topics.map(([title, text]) => (
          <article className="card" key={title}><h3>{title}</h3><p>{text}</p></article>
        ))}
      </div>
    </section>
  );
}
