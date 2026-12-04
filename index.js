import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Habilita CORS para peticiones desde frontends u otros orígenes
app.use(cors());

// Parsea cuerpos entrantes en formato JSON
app.use(express.json());

// Ruta de chequeo rápido para ver que el servidor funciona
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'API de catálogo de productos activa' });
});

// Middleware para rutas inexistentes (404)
app.use((req, res) => {
  res.status(404).json({
    error: 'Recurso no encontrado',
    message: `No existe la ruta ${req.method} ${req.originalUrl}`,
  });
});

// Middleware centralizado de manejo de errores
app.use((err, req, res, next) => {
  console.error(err);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: statusCode === 500 ? 'Error interno del servidor' : err.name || 'Error',
    message: err.message || 'Ocurrió un error inesperado',
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});