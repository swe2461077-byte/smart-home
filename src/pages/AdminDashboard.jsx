import { getOrders } from "../data/orders";
import { money, products } from "../data/products";

export default function AdminDashboard() {
  const orders = getOrders();
  const revenue = orders.reduce((s, o) => s + o.total, 0);
  return (
    <section className="section">
      <h1>Админ хуудас</h1>
      <p className="lead">Бүтээгдэхүүн: {products.length}. Захиалга: {orders.length}. Орлого: {money(revenue)}.</p>
      {orders.length ? (
        <table>
          <thead><tr><th>Огноо</th><th>Нэр</th><th>Утас</th><th>Бараа</th><th>Дүн</th></tr></thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}><td>{o.date}</td><td>{o.name}</td><td>{o.phone}</td><td>{o.lines.join(", ")}</td><td>{money(o.total)}</td></tr>
            ))}
          </tbody>
        </table>
      ) : <p>Захиалга ирээгүй байна.</p>}
    </section>
  );
}
