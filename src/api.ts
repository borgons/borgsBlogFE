import type { Post } from "./type"

const BASE = 'https://borgsblog.onrender.com/posts';

async function request<T>(url: string, init?: RequestInit): Promise<T> {
    const res = await fetch(url, {
      headers: { "Content-Type": "application/json"},
      ...init,
    });

    if(!res.ok) {
      throw new Error(res.status === 404 ? "Posts not yet...." : `Request failed (${res.status}).`);
    }
    return res.json() as Promise<T>;
}  

export const api = {
  list: () => request<Post[]>(`${BASE}`),
  get: (id: string) => request<Post>(`${BASE}/${id}`),
};
