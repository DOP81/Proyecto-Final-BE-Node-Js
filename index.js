import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

import instrumentosRouter from "./src/routes/instrumentos.router.js";
import authRouter from "./src/routes/auth.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "API de instrumentos activa" });
});

app.use("/api/instrumentos", instrumentosRouter);
app.use("/api/auth", authRouter);

app.use((req, res) => {
  res.status(404).json({
    error: "Recurso no encontrado",
    message: `No existe la ruta ${req.method} ${req.originalUrl}`,
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: statusCode === 500 ? "Error interno del servidor" : err.name || "Error",
    message: err.message || "Ocurrió un error inesperado",
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});