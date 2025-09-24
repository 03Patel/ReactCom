// src/utils/index.ts

// Example helper functions
export const formatDate = (date: Date): string => date.toLocaleDateString();

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);
