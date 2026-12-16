import { useState } from "react";
import { Link } from "react-router-dom";
import { money, products } from "../data/products";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { saveOrder } from "../data/orders";

export default function Cart() {
  const { items, change, clear } = useCart();
  const { user } = useAuth();
  const [done, setDone] = useState(false);

  const rows = items.map((i) => ({ ...products.find((p) => p.id === i.id), qty: i.qty }));
  const total = rows.reduce((s, r) => s + r.price * r.qty, 0);

  if (done) {
    return (
      <section className="section">
        <h1>Захиалга хүлээн авлаа</h1>
        <p>Манай ажилтан тантай 30 минутын дотор холбогдож, суурилуулалтын цагийг товлоно.</p>
        <Link className="btn" to="/products">Бүтээгдэхүүн үзэх</Link>
      </section>
    );
  }

  if (!rows.length) {
    return (
      <section className="section">
        <h1>Сагс хоосон байна</h1>
        <p>Бүтээгдэхүүн сонгоод сагсандаа нэмнэ үү.</p>
        <Link className="btn" to="/products">Бүтээгдэхүүн үзэх</Link>
      </section>
    );
  }

  return (
    <section className="section">
      <h1>Сагс</h1>
      {rows.map((r) => (
        <div className="row" key={r.id}>
          <img className="row-img" src={r.image} alt="" />
          <span>{r.name}</span>
          <span className="qty">
            <button onClick={() => change(r.id, -1)} aria-label="Хасах">−</button>
            {r.qty}
            <button onClick={() => change(r.id, 1)} aria-label="Нэмэх">+</button>
          </span>
          <b>{money(r.price * r.qty)}</b>
        </div>
      ))}
      <p className="total">Нийт: <b>{money(total)}</b></p>
      <form
        className="order"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.target);
          saveOrder({ email: user?.email || "зочин", name: f.get("name"), phone: f.get("phone"), total, lines: rows.map((r) => `${r.name} x${r.qty}`) });
          clear();
          setDone(true);
        }}
      >
        <input required name="name" defaultValue={user?.name} placeholder="Нэр" />
        <input required name="phone" pattern="[0-9]{8}" title="8 оронтой утасны дугаар" placeholder="Утасны дугаар" />
        <button className="btn">Захиалах</button>
      </form>
    </section>
  );
}
