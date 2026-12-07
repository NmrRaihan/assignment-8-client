import { authClient } from "@/lib/auth-client";
import { API_URL } from "@/lib/config";

/**
 * fetch() for the protected server routes. It gets a fresh token for the logged-in
 * user and sends it in the Authorization header. Returns null when nobody is logged in.
 */
export async function authedFetch(path: string, init: RequestInit = {}) {
  const { data } = await authClient.token();
  const token = data?.token;
  if (!token) return null;

  return fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init.headers,
      Authorization: `Bearer ${token}`,
    },
  });
}