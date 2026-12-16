import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Auth({ mode }) {
  const isLogin = mode === "login";
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const ok = isLogin
      ? login(f.get("email"), f.get("password"))
      : register(f.get("name"), f.get("email"), f.get("password"));
    if (ok) navigate(f.get("email") === "admin@smart.mn" ? "/admin" : "/dashboard");
    else setError(isLogin ? "Имэйл эсвэл нууц үг буруу байна." : "Энэ имэйл хаягаар бүртгэл үүссэн байна.");
  };

  return (
    <section className="section">
      <h1>{isLogin ? "Нэвтрэх" : "Бүртгүүлэх"}</h1>
      <form className="auth" onSubmit={submit}>
        {!isLogin && <input name="name" required placeholder="Нэр" />}
        <input name="email" type="email" required placeholder="Имэйл" />
        <input name="password" type="password" required minLength={6} placeholder="Нууц үг (6-аас дээш тэмдэгт)" />
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn">{isLogin ? "Нэвтрэх" : "Бүртгүүлэх"}</button>
        <p>
          {isLogin ? <>Бүртгэлгүй юу? <Link to="/register">Бүртгүүлэх</Link></> : <>Бүртгэлтэй юу? <Link to="/login">Нэвтрэх</Link></>}
        </p>
      </form>
    </section>
  );
}
