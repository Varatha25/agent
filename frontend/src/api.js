const getApiBase = () => {
  if (import.meta.env.VITE_API_BASE_URL) return import.meta.env.VITE_API_BASE_URL;
  if (typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
    return 'https://nexus-ai-backend-e0jn.onrender.com';
  }
  return 'http://localhost:8000';
};
const API_BASE = getApiBase();

export async function fetchChat() {
  const response = await fetch(`${API_BASE}/api/v1/chat`);
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return await response.json();
}
