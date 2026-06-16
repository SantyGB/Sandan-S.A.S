// src/models/Cita.js - Modelo de Cita

/**
 * Estructura de Cita
 * Ejemplo de modelo MongoDB:
 * 
 * import mongoose from 'mongoose';
 * 
 * const citaSchema = new mongoose.Schema({
 *   cliente: String,
 *   servicio: String,
 *   fecha: Date,
 *   hora: String,
 *   estado: { type: String, enum: ['Confirmado', 'Cancelado', 'Pendiente'] },
 *   negocioId: mongoose.Schema.Types.ObjectId,
 *   createdAt: { type: Date, default: Date.now }
 * });
 * 
 * export default mongoose.model('Cita', citaSchema);
 */
