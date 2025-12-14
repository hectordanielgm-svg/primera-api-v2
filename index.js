const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const routes = require('./routes');

app.use('/api/tareas', routes);

app.use((req, res) => {
  res.status(404).json({
    error: "Ruta no encontrada",
    mensaje: "El endpoint solicitado no existe",
    ruta: req.originalUrl
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
});