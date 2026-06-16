// src/services/openaiService.js - Servicio de OpenAI

/**
 * Servicio para interactuar con la API de OpenAI
 * 
 * Ejemplo:
 * 
 * import OpenAI from 'openai';
 * 
 * const openai = new OpenAI({
 *   apiKey: process.env.OPENAI_API_KEY
 * });
 * 
 * export async function procesarMensajeCliente(mensaje, sector) {
 *   const response = await openai.chat.completions.create({
 *     model: 'gpt-4',
 *     messages: [{ role: 'user', content: mensaje }]
 *   });
 *   
 *   return response.choices[0].message.content;
 * }
 */
