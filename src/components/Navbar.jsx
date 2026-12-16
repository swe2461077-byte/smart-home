import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { categories } from "../data/products";

const items = [
  { label: "Нүүр", to: "/" },
  { label: "Бүтээгдэхүүн", to: "/products", cat: "" },
  ...categories.slice(1, 4).map((c) => ({ label: c, to: `/products?cat=${encodeURIComponent(c)}`, cat: c })),
  { label: "Суурилуулалт", to: "/info/suurilulalt" },
  { label: "Хүргэлт", to: "/info/hurgelt" },
  { label: "Баталгаа", to: "/info/baltgaa" },
  { label: "Дэлгүүрийн тухай", to: "/info/tuhai" },
  { label: "Холбоо барих", to: "/info/holboo-barih" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname, search } = useLocation();
  const cat = new URLSearchParams(search).get("cat") || "";
  const isActive = (it) => (it.cat === undefined ? pathname === it.to : pathname === "/products" && cat === it.cat);

  return (
    <nav className={open ? "navbar open" : "navbar"} aria-label="Үндсэн цэс">
      <button className="menu-btn" aria-expanded={open} onClick={() => setOpen(!open)}>Цэс</button>
      <div className="menu">
        {items.map((it) => (
          <Link key={it.label} to={it.to} className={isActive(it) ? "active" : ""} onClick={() => setOpen(false)}>
            {it.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
