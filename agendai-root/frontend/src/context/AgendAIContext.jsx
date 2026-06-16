import React, { createContext, useState, useContext } from 'react';

// Crear el contexto
const AgendAIContext = createContext();

// Provider que encapsula toda la lógica
export function AgendAIProvider({ children }) {
  // Estados lógicos de la aplicación
  const [mostrarLogin, setMostrarLogin] = useState(false);
  const [sesionIniciada, setSesionIniciada] = useState(false);
  const [correo, setCorreo] = useState('');
  const [sectorActivo, setSectorActivo] = useState('mecanica');
  const [citaConfirmada, setCitaConfirmada] = useState(false);

  // Datos simulados para la tabla de administración
  const [citas, setCitas] = useState([
    { id: 1, cliente: "Dra. Laura Gómez", servicio: "Consulta General", estado: "Confirmado", hora: "09:00 AM" },
    { id: 2, cliente: "Carlos Mendoza", servicio: "Mantenimiento Express", estado: "Confirmado", hora: "11:30 AM" },
    { id: 3, cliente: "Ana Martínez", servicio: "Corte y Coloración", estado: "Confirmado", hora: "02:00 PM" },
  ]);

  // Configuración dinámica del simulador de servicios
  const datosSectores = {
    mecanica: {
      titulo: "Talleres Mecánicos",
      badge: "Taller Automotriz",
      mensajeCliente: "Hola, se me dañaron los frenos del carro, ¿tienen espacio el jueves en la tarde?",
      respuestaIA: "¡Hola! Claro que sí, detecto que necesitas una revisión de frenos (toma 1 hora). Tengo disponible el Jueves a las 3:00 PM. ¿Te agendo?",
      bloqueCalendario: "Revisión de Frenos",
      clienteNombre: "Alejandro Silva"
    },
    medico: {
      titulo: "Consultorios",
      badge: "Centro Médico",
      mensajeCliente: "Buenas, necesito una cita de control de pediatría urgente para esta semana.",
      respuestaIA: "¡Hola! Entiendo la urgencia. La Dra. Restrepo tiene un espacio disponible mañana martes a las 9:30 AM. ¿Te reservo el turno?",
      bloqueCalendario: "Control Pediatría",
      clienteNombre: "Marta Gómez (Pediatría)"
    },
    estetica: {
      titulo: "Salones de Estética",
      badge: "Studio &amp; Spa",
      mensajeCliente: "Hola! Quiero hacerme un cambio de color de cabello el sábado por la mañana, ¿se puede?",
      respuestaIA: "¡Hola! Qué súper cambio. El sábado tenemos libre a las 10:00 AM con nuestro especialista en color. ¿Confirmamos tu espacio?",
      bloqueCalendario: "Corte y Balayage",
      clienteNombre: "Lucía Fernández"
    }
  };

  // Funciones
  const manejarConfirmacion = () => {
    if (!citaConfirmada) {
      setCitaConfirmada(true);
      const nuevaCita = {
        id: Date.now(),
        cliente: datosSectores[sectorActivo].clienteNombre,
        servicio: datosSectores[sectorActivo].bloqueCalendario,
        estado: "Confirmado",
        hora: "03:00 PM"
      };
      setCitas([nuevaCita, ...citas]);
    }
  };

  const manejarLogin = (e) => {
    e.preventDefault();
    if (correo.trim() !== '') {
      setSesionIniciada(true);
      setMostrarLogin(false);
    }
  };

  const cerrarSesion = () => {
    setSesionIniciada(false);
    setCorreo('');
  };

  const cambiarSector = (nuevoSector) => {
    setSectorActivo(nuevoSector);
    setCitaConfirmada(false);
  };

  return (
    <AgendAIContext.Provider value={{
      mostrarLogin,
      setMostrarLogin,
      sesionIniciada,
      setSesionIniciada,
      correo,
      setCorreo,
      sectorActivo,
      setSectorActivo,
      citaConfirmada,
      setCitaConfirmada,
      citas,
      setCitas,
      datosSectores,
      manejarConfirmacion,
      manejarLogin,
      cerrarSesion,
      cambiarSector
    }}>
      {children}
    </AgendAIContext.Provider>
  );
}

// Hook para usar el contexto
export function useAgendAI() {
  const context = useContext(AgendAIContext);
  if (!context) {
    throw new Error('useAgendAI debe ser utilizado dentro de AgendAIProvider');
  }
  return context;
}
