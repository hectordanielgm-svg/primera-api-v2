// routes.js
const express = require('express');
const router = express.Router();

// GET todas las tareas
router.get('/', (req, res) => {
  res.json({ mensaje: "Obteniendo todas las tareas" });
});

// POST crear tarea
router.post('/', (req, res) => {
  res.json({ mensaje: "Tarea creada" });
});

// PUT actualizar tarea
router.put('/:id', (req, res) => {
  const id = req.params.id;
  res.json({ mensaje: `Tarea con ID ${id} actualizada` });
});

// DELETE eliminar tarea
router.delete('/:id', (req, res) => {
  const id = req.params.id;
  res.json({ mensaje: `Tarea con ID ${id} eliminada` });
});

module.exports = router;