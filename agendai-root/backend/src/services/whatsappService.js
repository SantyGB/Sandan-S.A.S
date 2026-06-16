// src/services/whatsappService.js - Servicio de WhatsApp (Twilio)

/**
 * Servicio para enviar mensajes via WhatsApp usando Twilio
 * 
 * Ejemplo:
 * 
 * import twilio from 'twilio';
 * 
 * const client = twilio(
 *   process.env.TWILIO_ACCOUNT_SID,
 *   process.env.TWILIO_AUTH_TOKEN
 * );
 * 
 * export async function enviarMensajeWhatsApp(numero, mensaje) {
 *   const response = await client.messages.create({
 *     body: mensaje,
 *     from: `whatsapp:${process.env.TWILIO_PHONE_NUMBER}`,
 *     to: `whatsapp:${numero}`
 *   });
 *   
 *   return response;
 * }
 */
