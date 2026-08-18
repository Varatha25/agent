const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export async function fetchChat() {
  const response = await fetch(`${API_BASE}/api/v1/chat`);
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return await response.json();
}
