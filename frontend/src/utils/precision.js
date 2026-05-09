/**
 * PRECISION UTILITIES V2.0
 * Handles high-fidelity biological sensor smoothing and jitter reduction.
 */

export const formatValue = (value) => {
  if (value === undefined || value === null) return 0;
  return Number(parseFloat(value).toFixed(3));
};

export const shouldUpdate = (prev, next, threshold = 0.001) => {
  if (prev === null) return true;
  return Math.abs(next - prev) >= threshold;
};

export const smoothValue = (history = [], windowSize = 3) => {
  if (!history || history.length === 0) return 0;
  const lastN = history.slice(-windowSize);
  const sum = lastN.reduce((a, b) => a + b, 0);
  return formatValue(sum / lastN.length);
};
