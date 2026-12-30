"use client";
import { useEffect, useState } from "react";

// Frontend-only auth: users and the current session live in localStorage.
const USERS = "yt_users";
const CURRENT = "yt_current";
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const notify = () => window.dispatchEvent(new Event("yt-auth"));

export function register({ name, email, password }) {
  const users = read(USERS, []);
  if (users.some((u) => u.email === email)) return { error: "User already exists" };
  localStorage.setItem(USERS, JSON.stringify([...users, { name, email, password }]));
  return {};
}

export function login({ email, password }) {
  const u = read(USERS, []).find((x) => x.email === email && x.password === password);
  if (!u) return { error: "Invalid credentials" };
  localStorage.setItem(CURRENT, JSON.stringify({ name: u.name, email: u.email }));
  notify();
  return {};
}

export function logout() {
  localStorage.removeItem(CURRENT);
  notify();
}

export function useAuth() {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const sync = () => { setUser(read(CURRENT, null)); setReady(true); };
    sync();
    window.addEventListener("yt-auth", sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener("yt-auth", sync); window.removeEventListener("storage", sync); };
  }, []);
  return { user, ready };
}
