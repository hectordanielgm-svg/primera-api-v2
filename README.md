# 📝 API de Tareas

API REST simple para gestionar tareas usando Node.js y Express.js.

## 🚀 Instalación y ejecución

```bash
# Instalar dependencias
npm install

# Iniciar servidor
npm start
```

El servidor corre en: `http://localhost:3000`

## 📌 Endpoints

| Método | URL | Descripción |
|--------|-----|-------------|
| GET | `/api/tareas` | Ver todas las tareas |
| GET | `/api/tareas/:id` | Ver una tarea |
| POST | `/api/tareas` | Crear tarea |
| PUT | `/api/tareas/:id` | Actualizar tarea |
| DELETE | `/api/tareas/:id` | Eliminar tarea |

## 🧪 Ejemplos de uso

### 1. GET - Ver todas las tareas

**Petición:**
```
GET http://localhost:3000/api/tareas
```

**Respuesta:**
```json
{
  "mensaje": "Lista de tareas obtenida exitosamente",
  "tareas": [
    {
      "id": 1,
      "titulo": "Estudiar Node.js",
      "descripcion": "Aprender sobre Express y APIs REST",
      "completada": false
    }
  ]
}
```

![GET todas](screenshots/get-all.png)

---

### 2. POST - Crear tarea

**Petición:**
```
POST http://localhost:3000/api/tareas
Content-Type: application/json

{
  "titulo": "Terminar proyecto",
  "descripcion": "Completar la API REST",
  "completada": false
}
```

**Respuesta:**
```json
{
  "mensaje": "Tarea creada exitosamente",
  "tarea": {
    "id": 4,
    "titulo": "Terminar proyecto",
    "descripcion": "Completar la API REST",
    "completada": false
  }
}
```

![POST crear](screenshots/post-create.png)

---

### 3. PUT - Actualizar tarea

**Petición:**
```
PUT http://localhost:3000/api/tareas/1
Content-Type: application/json

{
  "completada": true
}
```

**Respuesta:**
```json
{
  "mensaje": "Tarea actualizada exitosamente",
  "tarea": {
    "id": 1,
    "titulo": "Estudiar Node.js",
    "descripcion": "Aprender sobre Express y APIs REST",
    "completada": true
  }
}
```

![PUT actualizar](screenshots/put-update.png)

---

### 4. DELETE - Eliminar tarea

**Petición:**
```
DELETE http://localhost:3000/api/tareas/2
```

**Respuesta:**
```json
{
  "mensaje": "Tarea eliminada exitosamente",
  "tarea": {
    "id": 2,
    "titulo": "Hacer ejercicio",
    "descripcion": "Ir al gimnasio por 1 hora",
    "completada": true
  }
}
```

![DELETE eliminar](screenshots/delete-task.png)

---

## 📁 Estructura del proyecto

```
primera-api/
├── index.js       # Servidor principal
├── routes.js      # Rutas CRUD
├── data.js        # Datos de tareas
└── package.json   # Dependencias
```

## ✅ Validaciones

- `titulo` y `descripcion` son obligatorios
- `completada` debe ser `true` o `false`
- Retorna error 400 si faltan campos
- Retorna error 404 si no existe la tarea

## 🎯 Decisiones de diseño

**Separación de archivos:** El código se divide en `index.js` (servidor), `routes.js` (rutas) y `data.js` (datos) para mantener el proyecto organizado.

**Validaciones:** Se validan campos obligatorios y tipos de datos antes de crear o actualizar, retornando mensajes claros en caso de error.

**Códigos HTTP:** Se usan códigos estándar (200, 201, 400, 404) para indicar el resultado de cada operación.

---

**Autor:** [Tu nombre]  
**Fecha:** Diciembre 2024