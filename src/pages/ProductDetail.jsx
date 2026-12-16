import { Link, useParams } from "react-router-dom";
import { money, products } from "../data/products";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

export default function ProductDetail() {
  const { id } = useParams(); // URL-аас /products/:id
  const { add } = useCart();
  const p = products.find((x) => x.id === Number(id));

  if (!p) {
    return (
      <section className="section">
        <h1>Бүтээгдэхүүн олдсонгүй</h1>
        <Link to="/products">Бүтээгдэхүүний жагсаалт руу буцах</Link>
      </section>
    );
  }

  return (
    <>
    <section className="section detail">
      <img className="detail-img" src={p.image} alt={p.name} />
      <div>
        <Link to="/products">Бүх бүтээгдэхүүн рүү буцах</Link>
        <h1>{p.name}</h1>
        <p>{p.desc}</p>
        <table className="specs">
          <tbody>
            {p.specs.map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}
          </tbody>
        </table>
        <p className="price">{money(p.price)}</p>
        <button className="btn" onClick={() => add(p.id)}>Сагсанд нэмэх</button>
      </div>
    </section>
    <section className="section">
      <h2>Төстэй бүтээгдэхүүн</h2>
      <div className="grid">
        {products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 3).map((x) => <ProductCard key={x.id} product={x} />)}
      </div>
    </section>
    </>
  );
}
