const API_BASE = "http://localhost:4000/api";

// Buscar versículos por palabra clave
export async function searchVerses(query) {
  try {
    const response = await fetch(
      `${API_BASE}/search?query=${encodeURIComponent(query)}`
    );
    if (!response.ok) { /* manejo de error */ }
    const data = await response.json();
    console.log(data)
    return data; 
  } catch (error) {
    console.error("Error al buscar versículos:", error);
    return [];
  }
}

// Obtener un pasaje específico
export async function getPassage(passageId) {
  try {
    const response = await fetch(
      `${API_BASE}/passage/${passageId}`
    );
    if (!response.ok) { /* manejo de error */ }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error al obtener pasaje:", error);
    return null;
  }
}



