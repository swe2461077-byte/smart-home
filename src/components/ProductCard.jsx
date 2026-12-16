import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { money } from "../data/products";

export default function ProductCard({ product }) {
  const { add } = useCart();
  const to = `/products/${product.id}`;
  const off = product.old ? Math.round((1 - product.price / product.old) * 100) : 0;
  return (
    <article className="card">
      <Link to={to} className="card-img">
        <img src={product.image} alt={product.name} />
        {off > 0 && <span className="badge">-{off}%</span>}
      </Link>
      <h3><Link to={to}>{product.name}</Link></h3>
      <p>{product.short}</p>
      <div className="card-foot">
        <span><b>{money(product.price)}</b>{product.old && <s>{money(product.old)}</s>}</span>
        <button onClick={() => add(product.id)}>Сагсанд нэмэх</button>
      </div>
    </article>
  );
}
