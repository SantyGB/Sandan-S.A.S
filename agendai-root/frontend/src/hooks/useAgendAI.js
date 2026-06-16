import { useAgendAI } from '../context/AgendAIContext';

/**
 * Hook personalizado para manejar la lógica de autenticación
 */
export function useAuth() {
  const { sesionIniciada, correo, manejarLogin, cerrarSesion } = useAgendAI();

  return {
    sesionIniciada,
    correo,
    manejarLogin,
    cerrarSesion
  };
}

/**
 * Hook personalizado para manejar la lógica del demo
 */
export function useDemo() {
  const { 
    sectorActivo, 
    citaConfirmada, 
    datosSectores, 
    manejarConfirmacion, 
    cambiarSector 
  } = useAgendAI();

  return {
    sectorActivo,
    citaConfirmada,
    datosSectores,
    manejarConfirmacion,
    cambiarSector
  };
}

/**
 * Hook personalizado para manejar las citas
 */
export function useCitas() {
  const { citas, setCitas } = useAgendAI();

  return {
    citas,
    setCitas
  };
}
