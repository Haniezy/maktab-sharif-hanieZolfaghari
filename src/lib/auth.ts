import api from "@/lib/api";
import type { LoginResponse } from "@/types/auth";

export async function login(
  username: string,
  password: string
): Promise<LoginResponse> {
  const res = await api.post("/api/auth/login", { username, password });
  return res.data;
}

export async function register(data: {
  firstname: string;
  lastname: string;
  username: string;
  password: string;
  phoneNumber: string;
  address: string;
}) {
  const res = await api.post("/api/auth/signup", data);
  return res.data;
}