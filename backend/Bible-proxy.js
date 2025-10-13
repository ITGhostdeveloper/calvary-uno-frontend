require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { query, param, validationResult } = require("express-validator");

const app = express();
const PORT = 4000;

const API_KEY = process.env.BIBLE_API_KEY;
const API_BASE = "https://api.scripture.api.bible/v1";

// Middleware CORS para permitir solicitudes desde el frontend
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

//  Middleware para manejar errores de validación
function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}

//  Endpoint para buscar versículos con validación
app.get(
  "/api/search",
  [
    query("query")
      .trim()
      .notEmpty()
      .withMessage("El parámetro 'query' es obligatorio")
      .isLength({ min: 2 })
      .withMessage("La búsqueda debe tener al menos 2 caracteres"),
  ],
  handleValidationErrors,
  async (req, res) => {
    const { query: searchQuery } = req.query;

    let formattedQuery = searchQuery
      .trim()
      .replace(/\s+/g, " ")
      .replace(/\.\s+/g, " ");

    try {
      const bibleId = "592420522e16049f-01"; // Spanish Reina-Valera 1960
      const apiUrl = `${API_BASE}/bibles/${bibleId}/search?query=${encodeURIComponent(
        formattedQuery
      )}`;

      const response = await fetch(apiUrl, {
        headers: {
          "Content-Type": "application/json",
          "api-key": API_KEY,
        },
      });

      const responseText = await response.text();

      if (!response.ok) {
        console.error("Bible API returned error status:", response.status);
        console.error("Error response body:", responseText);

        let errorMessage = "Error from Bible API";
        try {
          const errorData = JSON.parse(responseText);
          if (errorData.message) errorMessage = errorData.message;
        } catch (e) {}

        if (response.status === 400) {
          return res.status(400).json({
            error:
              "Búsqueda inválida. Intenta con palabras clave como 'amor', 'fe', o referencias como 'Juan 3:16'",
            details: errorMessage,
          });
        }

        return res.status(response.status).json({
          error: errorMessage,
          status: response.status,
        });
      }

      let data;
      try {
        data = JSON.parse(responseText);
      } catch (parseError) {
        console.error("Failed to parse JSON:", parseError.message);
        console.error("Raw text was:", responseText);
        return res.status(500).json({ error: "Invalid JSON from Bible API" });
      }

      const verses = data.data?.verses || [];
      res.json(verses);
    } catch (error) {
      console.error("Unexpected error in /api/search:", error);
      console.error("Error stack:", error.stack);
      res.status(500).json({
        error: "Error al buscar versículos",
        details: error.message,
      });
    }
  }
);

//  Endpoint para obtener un pasaje por ID con validación
app.get(
  "/api/passage/:id",
  [
    param("id")
      .trim()
      .notEmpty()
      .withMessage("El parámetro 'id' es obligatorio")
      .isLength({ min: 5 })
      .withMessage("El ID del pasaje no parece válido"),
  ],
  handleValidationErrors,
  async (req, res) => {
    const { id } = req.params;

    try {
      const bibleId = "592420522e16049f-01"; // Spanish Reina-Valera 1960
      const apiUrl = `${API_BASE}/bibles/${bibleId}/passages/${id}`;

      const response = await fetch(apiUrl, {
        headers: {
          "Content-Type": "application/json",
          "api-key": API_KEY,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Bible API error:", response.status, errorText);
        return res.status(response.status).json({
          error: "Error from Bible API",
          status: response.status,
        });
      }

      const data = await response.json();
      res.json(data.data || null);
    } catch (error) {
      console.error("Error en /api/passage:", error);
      res.status(500).json({ error: "Error al obtener pasaje" });
    }
  }
);

app.use((err, req, res, next) => {
  console.error("🔥 Error inesperado:", err.stack || err);
  res.status(500).json({
    error: "Error inesperado en el servidor",
    details: err.message || "Sin detalles adicionales",
  });
});

app.listen(PORT, () => {
  console.log(`✅ Proxy backend escuchando en http://localhost:${PORT}`);
});
