// src/routes/citasRoutes.js - Rutas de Citas

/**
 * Rutas de citas:
 * - GET /api/citas
 * - POST /api/citas
 * - PUT /api/citas/:id
 * - DELETE /api/citas/:id
 * 
 * Ejemplo:
 * 
 * import express from 'express';
 * import { crearCita, obtenerCitas, actualizarCita, cancelarCita } from '../controllers/citaController.js';
 * 
 * const router = express.Router();
 * 
 * router.get('/', obtenerCitas);
 * router.post('/', crearCita);
 * router.put('/:id', actualizarCita);
 * router.delete('/:id', cancelarCita);
 * 
 * export default router;
 */
