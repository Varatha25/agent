export async function fetchChat() {
  const response = await fetch('http://localhost:8000/api/v1/chat');
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return await response.json();
}
