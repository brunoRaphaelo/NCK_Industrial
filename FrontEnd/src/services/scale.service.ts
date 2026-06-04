export async function getWeight() {
  const response = await fetch(
    'http://localhost:3001/weight'
  );

  return response.json();
}