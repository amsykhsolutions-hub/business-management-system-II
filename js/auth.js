// auth.js

import { apiRequest } from "./api.js";

// REGISTER
export async function registerUser(name, email, password) {
  return await apiRequest("/api/auth/register", "POST", {
    name,
    email,
    password,
  });
}

// LOGIN
export async function loginUser(email, password) {
  const data = await apiRequest("/api/auth/login", "POST", {
    email,
    password,
  });

  // save token
  localStorage.setItem("token", data.token);

  return data;
}

// LOGOUT
export function logoutUser() {
  localStorage.removeItem("token");
}