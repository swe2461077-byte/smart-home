import { Link } from "react-router-dom";
import { categories } from "../data/products";

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div>
          <h3>УХААЛАГ ГЭР</h3>
          <p>Гэр, оффисоо ухаалаг болгох төхөөрөмжийн нэгдсэн дэлгүүр.</p>
        </div>
        <div>
          <h3>АНГИЛАЛ</h3>
          {categories.slice(1, 4).map((c) => (
            <Link key={c} to={`/products?cat=${encodeURIComponent(c)}`}>{c}</Link>
          ))}
        </div>
        <div>
          <h3>ҮЙЛЧИЛГЭЭ</h3>
          <Link to="/info/suurilulalt">Суурилуулалт</Link>
          <Link to="/info/hurgelt">Хүргэлт</Link>
          <Link to="/info/baltgaa">Баталгаа</Link>
        </div>
        <div>
          <h3>ХОЛБОО БАРИХ</h3>
          <p>Улаанбаатар, Сүхбаатар дүүрэг</p>
          <p>Утас: 7000-0000</p>
          <p>Даваа-Бямба 10:00-19:00</p>
        </div>
      </footer>
      <div className="copyright">© 2026 Ухаалаг Гэр</div>
    </>
  );
}
