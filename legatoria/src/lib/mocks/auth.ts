"use client";

export type MockUser = {
  id: string;
  name: string;
  email: string;
  role: "cliente" | "admin" | "operatore";
};

const STORAGE_KEY = "astro_legatoria_mock_user";

export function getMockUser(): MockUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as MockUser) : null;
  } catch {
    return null;
  }
}

export function mockLogin(email: string, name?: string): MockUser {
  const user: MockUser = {
    id: `user_${Date.now()}`,
    name: name || email.split("@")[0] || "Cliente",
    email,
    role: email.includes("admin") ? "admin" : "cliente",
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  return user;
}

export function mockRegister(name: string, email: string): MockUser {
  return mockLogin(email, name);
}

export function mockLogout() {
  localStorage.removeItem(STORAGE_KEY);
}
