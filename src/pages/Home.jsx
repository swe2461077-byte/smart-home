import { Link } from "react-router-dom";
import { news, products } from "../data/products";
import ProductCard from "../components/ProductCard";
import NewsCard from "../components/NewsCard";
import { asset } from "../utils/asset";

const sale = `/products?cat=${encodeURIComponent("Хямдрал")}`;
const quick = [
  ["Хямдралтай бүтээгдэхүүн", sale],
  ["Суурилуулалт", "/info/suurilulalt"],
  ["Хүргэлт", "/info/hurgelt"],
  ["Баталгаа", "/info/baltgaa"],
  ["Дэлгүүрийн тухай", "/info/tuhai"],
  ["Холбоо барих", "/info/holboo-barih"],
];

export default function Home() {
  return (
    <>
      <section className="banner">
        <div className="collage" aria-hidden="true">
          {products.slice(0, 9).map((p) => <img key={p.id} src={p.image} alt="" />)}
        </div>
        <div className="banner-text">
          <h1>Ухаалаг Гэр</h1>
          <p>Гэр, оффисоо ухаалаг болгох төхөөрөмжийн нэгдсэн дэлгүүр</p>
          <Link className="btn light" to="/products">Дэлгэрэнгүй</Link>
        </div>
        <span className="banner-big" aria-hidden="true">ХЯМДРАЛ 2026</span>
      </section>

      <section className="section">
        <h2>Онцлох бүтээгдэхүүн</h2>
        <div className="grid">{products.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>

      <section className="section">
        <h2>Хямдралтай бүтээгдэхүүн</h2>
        <div className="grid">{products.filter((p) => p.old).slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>

      <section className="section important">
        <img src={asset("images/lock.svg")} alt="Хурууны хээний ухаалаг цоож" />
        <div>
          <h2>Хурдан холбоос</h2>
          <div className="link-cards">
            {quick.map(([label, to]) => <Link key={label} to={to}>{label}</Link>)}
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Мэдээ, зөвлөгөө</h2>
        <div className="grid">{news.map((n) => <NewsCard key={n.title} {...n} />)}</div>
      </section>
    </>
  );
}
