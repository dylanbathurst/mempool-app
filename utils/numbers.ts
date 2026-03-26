export const formatPercentage = (float: number, decimals?: number): string => {
  return `${(float * 100).toFixed(decimals || 0)}%`;
};
