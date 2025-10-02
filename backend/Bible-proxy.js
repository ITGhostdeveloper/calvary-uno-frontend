// bible-proxy.js
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 4000;

// Tu API key privada (¡no la subas a GitHub!)
const API_KEY = "tu_api_key_aqui";
const API_BASE = "https://api.scripture.api.bible/v1";

app.use(cors()); // Permite peticiones desde tu frontend

// Endpoint para buscar versículos
app.get("/api/search", async (req, res) => {
  const { query } = req.query;
  try {
    const response = await fetch(
      // Correcto:
      `${API_BASE}/search?query=${encodeURIComponent(
        query
      )}&bibleId=de4e12af7f28f599-02`,
      {
        headers: {
          "Content-Type": "application/json",
          "api-key": API_KEY,
        },
      }
    );
    const data = await response.json();
    res.json(data.data);
  } catch (error) {
    console.error("Error en /api/search:", error);
    res.status(500).json({ error: "Error al buscar versículos" });
  }
});

// Endpoint para obtener un pasaje específico
app.get("/api/passage/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const response = await fetch(
      // Correcto:
      `${API_BASE}/passages/${id}?bibleId=de4e12af7f28f599-02`,
      {
        headers: {
          "Content-Type": "application/json",
          "api-key": API_KEY,
        },
      }
    );
    const data = await response.json();
    res.json(data.data);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener pasaje" });
  }
});

app.listen(PORT, () => {
  console.log(`Proxy backend escuchando en http://localhost:${PORT}`);
});
