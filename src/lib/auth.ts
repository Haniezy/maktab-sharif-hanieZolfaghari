import api from './api';

export async function login(username: string, password: string) {

  const res = await api.post('/auth/login', { username, password });
  

  localStorage.setItem('accessToken', res.data.token.accessToken);
  

  return res.data;
}
