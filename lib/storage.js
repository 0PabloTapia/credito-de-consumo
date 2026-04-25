// Persistencia simple de la simulación en sessionStorage para
// pasar datos entre la página principal y el formulario.

const KEY = 'simulacion-credito';

export function saveSimulation(data) {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch (_) {}
}

export function loadSimulation() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}
