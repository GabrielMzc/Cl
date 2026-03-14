/**
 * Períodos do relacionamento:
 * - 10/fev/2024 até 31/ago/2025 (separação em agosto)
 * - 10/jan/2026 até hoje
 */

const START_1 = new Date(2024, 1, 10);   // 10 fev 2024
const END_1 = new Date(2025, 7, 31);     // 31 ago 2025
const START_2 = new Date(2026, 0, 10);   // 10 jan 2026

function daysBetween(a, b) {
  const ms = b.getTime() - a.getTime();
  return Math.floor(ms / (1000 * 60 * 60 * 24));
}

export function getTotalDaysTogether() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const period1 = daysBetween(START_1, END_1);
  const period2 = today >= START_2 ? daysBetween(START_2, today) : 0;
  return period1 + period2;
}
