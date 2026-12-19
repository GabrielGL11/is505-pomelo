// Regla de negocio: porcentaje de horas usadas de un proyecto y su estado.
// Módulo puro: lo usan el navegador (dashboard.js) y las pruebas de Node.
export const WARNING_THRESHOLD = 80

export function percentUsed(minutes, budgetHours) {
  if (!Number.isFinite(minutes) || !Number.isFinite(budgetHours) || budgetHours <= 0) return 0
  return Math.round(100 * minutes / (60 * budgetHours))
}

// 'ok' (<80 %), 'warning' (80–100 %), 'over' (>100 %)
export function usageStatus(percent) {
  if (percent > 100) return 'over'
  if (percent >= WARNING_THRESHOLD) return 'warning'
  return 'ok'
}

export function remainingMinutes(minutes, budgetHours) {
  return Math.max(0, Math.round(60 * budgetHours - minutes))
}
