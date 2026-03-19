import api from "@/service/api";

export async function login(username: string, password: string) {
  const res = await api.post("/api/auth/login", { username, password });

  localStorage.setItem("accessToken", res.data.token.accessToken);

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
