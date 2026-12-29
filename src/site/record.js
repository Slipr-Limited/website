// Reads a tipster's public record from the Slipr server.
const API = import.meta.env.VITE_API_URL || 'https://backend-2-e4i7.onrender.com';

export async function getRecord(username, signal) {
  const res = await fetch(`${API}/api/records/${encodeURIComponent(username)}`, { signal });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Record request failed (${res.status})`);
  return (await res.json()).data;
}

export const naira  = (n) => `₦${Math.round(Math.abs(n)).toLocaleString('en-NG')}`;
export const signed = (n) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${naira(n)}`;
