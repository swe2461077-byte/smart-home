import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { asset } from "../utils/asset";

export default function Header() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  const search = (e) => {
    e.preventDefault();
    navigate(`/products?q=${encodeURIComponent(new FormData(e.target).get("q"))}`);
  };

  return (
    <header className="header">
      <Link to="/" className="logo-section">
        <img src={asset("logo.svg")} alt="Ухаалаг Гэр лого" width="64" height="64" />
        <span className="shop-title">
          <strong>УХААЛАГ ГЭР</strong>
          <small>SMART HOME STORE</small>
        </span>
      </Link>

      <div className="head-right">
        <form onSubmit={search} role="search">
          <input name="q" placeholder="Бүтээгдэхүүн хайх" aria-label="Бүтээгдэхүүн хайх" />
        </form>
        <div className="top-links">
          <Link to={`/products?cat=${encodeURIComponent("Хямдрал")}`}>Хямдрал</Link>
          <Link to="/cart">Сагс ({count})</Link>
          {user ? (
            <>
              <Link to={user.role === "admin" ? "/admin" : "/dashboard"}>Хяналтын самбар</Link>
              <button onClick={() => { logout(); navigate("/"); }}>Гарах</button>
            </>
          ) : (
            <>
              <Link to="/login">Нэвтрэх</Link>
              <Link to="/register">Бүртгүүлэх</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
