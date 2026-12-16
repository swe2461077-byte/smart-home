import { useAuth } from "../context/AuthContext";
import { getOrders } from "../data/orders";
import { money } from "../data/products";

export default function Dashboard() {
  const { user } = useAuth();
  const orders = getOrders().filter((o) => o.email === user.email);
  return (
    <section className="section">
      <h1>Хяналтын самбар</h1>
      <p className="lead">Нэр: {user.name}. Имэйл: {user.email}.</p>
      <h2>Миний захиалгууд</h2>
      {orders.length ? orders.map((o) => (
        <article className="order-card" key={o.id}>
          <span>{o.date}</span><span>{o.lines.join(", ")}</span><b>{money(o.total)}</b>
        </article>
      )) : <p>Захиалга байхгүй байна. Бүтээгдэхүүн сонгоод сагсаар захиална уу.</p>}
    </section>
  );
}
