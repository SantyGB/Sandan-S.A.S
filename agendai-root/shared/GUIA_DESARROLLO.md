# 🔧 Guía de Desarrollo - AgendAI

## Primeros Pasos

### 1. Clonar/Descargar el Proyecto
```bash
cd agendai-root
```

### 2. Instalar Dependencias

**Frontend:**
```bash
cd frontend
npm install
```

**Backend:**
```bash
cd backend
npm install
```

### 3. Configurar Variables de Entorno

**Frontend** (`frontend/.env.local`):
```
VITE_API_URL=http://localhost:8000
VITE_APP_NAME=AgendAI
```

**Backend** (`backend/.env`):
```
MONGODB_URI=mongodb://localhost:27017/agendai
JWT_SECRET=tu_clave_super_segura
PORT=8000
NODE_ENV=development
```

### 4. Iniciar los Servidores

**Terminal 1 - Frontend:**
```bash
cd frontend
npm run dev
```

**Terminal 2 - Backend:**
```bash
cd backend
npm run dev
```

Accede a `http://localhost:3000`

## 📝 Agregar un Nuevo Componente

### Paso 1: Crear el archivo
```bash
touch src/components/ui/MiComponente.jsx
```

### Paso 2: Escribir el componente
```jsx
export function MiComponente({ prop1, prop2 }) {
  return <div>{prop1}</div>;
}
```

### Paso 3: Importar en App.jsx o donde se use
```jsx
import { MiComponente } from './components/ui/MiComponente';
```

## 🔌 Agregar una Nueva Sección

1. Crear archivo en `components/seccion/MiSeccion.jsx`
2. Importar en `App.jsx`
3. Agregar en el `<main>` junto a otras secciones

## 🛣️ Agregar una Nueva Ruta (Backend)

1. Crear controlador en `src/controllers/`
2. Crear rutas en `src/routes/`
3. Importar rutas en `server.js`
4. Ejemplo:

```javascript
// src/routes/miRuta.js
import express from 'express';
import { miControlador } from '../controllers/miController.js';

const router = express.Router();
router.get('/', miControlador);

export default router;
```

## 🧪 Testing

```bash
# Frontend (con Jest)
npm test

# Backend (con Mocha)
npm test
```

## 📦 Build para Producción

**Frontend:**
```bash
cd frontend
npm run build
```

**Backend:**
```bash
# El backend se despliega normalmente, no necesita build
npm start
```

## 🐛 Debugging

### Frontend
- Usar React DevTools
- Inspeccionar estado con Context
- Console.log en componentes

### Backend
- Usar `nodemon` para recarga automática
- Logs en terminal
- Usar insomnia/Postman para probar API

## 📚 Convenciones de Código

### Naming
- Componentes: PascalCase (`MyComponent.jsx`)
- Archivos: PascalCase para componentes, camelCase para utils
- Variables: camelCase (`myVariable`)
- Constantes: UPPER_SNAKE_CASE (`MY_CONSTANT`)

### Estructura de Componentes
```jsx
export function MiComponente({ prop1, prop2, ...props }) {
  // Estado
  // Funciones
  // Render
  return (
    // JSX
  );
}
```

## 🚀 Deploy

### Frontend (Vercel)
```bash
npm i -g vercel
vercel
```

### Backend (Railway o Render)
1. Conectar repositorio Git
2. Configurar variables de entorno
3. Deploy automático

## 📚 Recursos Útiles

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Express.js](https://expressjs.com)
- [MongoDB](https://mongodb.com)

---

¡Feliz Coding! 🎉
