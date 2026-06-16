// server.js - Punto de entrada del servidor backend

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas de prueba
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend está funcionando correctamente' });
});

// Rutas a importar (cuando existan)
// import authRoutes from './src/routes/authRoutes.js';
// import citasRoutes from './src/routes/citasRoutes.js';
// app.use('/api/auth', authRoutes);
// app.use('/api/citas', citasRoutes);

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Error interno del servidor' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor ejecutándose en http://localhost:${PORT}`);
});
