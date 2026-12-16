import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const admin = { name: "Админ", email: "admin@smart.mn", password: "admin123", role: "admin" };

// Лабын жишээ: жинхэнэ сайтад нууц үгийг localStorage-д хадгалдаггүй, сервер хэрэгтэй
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read("user", null));

  const login = (email, password) => {
    const found = [admin, ...read("users", [])].find((u) => u.email === email && u.password === password);
    if (!found) return false;
    const safe = { name: found.name, email: found.email, role: found.role };
    localStorage.setItem("user", JSON.stringify(safe));
    setUser(safe);
    return true;
  };

  const register = (name, email, password) => {
    const users = read("users", []);
    if (email === admin.email || users.some((u) => u.email === email)) return false;
    localStorage.setItem("users", JSON.stringify([...users, { name, email, password, role: "customer" }]));
    return login(email, password);
  };

  const logout = () => { localStorage.removeItem("user"); setUser(null); };

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
}
