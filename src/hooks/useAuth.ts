import { useState, useEffect, useCallback } from "react";

export interface User {
  email: string;
  name: string;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("currentUser");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const login = useCallback((email: string, password: string): string | null => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const found = users.find((u: any) => u.email === email && u.password === password);
    if (!found) return "Invalid email or password";
    const u: User = { email: found.email, name: found.name };
    localStorage.setItem("currentUser", JSON.stringify(u));
    setUser(u);
    return null;
  }, []);

  const signup = useCallback((name: string, email: string, password: string): string | null => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find((u: any) => u.email === email)) return "Email already registered";
    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    const u: User = { email, name };
    localStorage.setItem("currentUser", JSON.stringify(u));
    setUser(u);
    return null;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("currentUser");
    setUser(null);
  }, []);

  return { user, login, signup, logout };
}
