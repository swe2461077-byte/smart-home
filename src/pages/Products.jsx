import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { categories, products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [params, setParams] = useSearchParams();
  const [sort, setSort] = useState("");
  const cat = params.get("cat") || "Бүгд";
  const q = params.get("q") || "";

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next, { replace: true });
  };

  const list = products
    .filter((p) => (cat === "Бүгд" || (cat === "Хямдрал" ? p.old : p.category === cat)) && p.name.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (sort === "asc" ? a.price - b.price : sort === "desc" ? b.price - a.price : a.id - b.id));

  return (
    <section className="section">
      <h1>Бүтээгдэхүүн</h1>
      <div className="filters">
        {categories.map((c) => (
          <button key={c} className={c === cat ? "chip active" : "chip"} onClick={() => setParam("cat", c === "Бүгд" ? "" : c)}>{c}</button>
        ))}
      </div>
      <div className="filters">
        <input value={q} onChange={(e) => setParam("q", e.target.value)} placeholder="Нэрээр хайх" aria-label="Нэрээр хайх" />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Эрэмбэлэх">
          <option value="">Эрэмбэлэх</option>
          <option value="asc">Үнэ өсөхөөр</option>
          <option value="desc">Үнэ буурахаар</option>
        </select>
        <span className="muted count">{list.length} бүтээгдэхүүн</span>
      </div>
      {list.length ? (
        <div className="grid">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      ) : (
        <p>Илэрц олдсонгүй. Өөр ангилал сонгох эсвэл хайлтаа өөрчилнө үү.</p>
      )}
    </section>
  );
}
