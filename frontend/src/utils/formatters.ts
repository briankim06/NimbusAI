export const formatAccountMask = (input: string): string => {
  if (!input) return '****';
  const digits = input.replace(/\D/g, '');
  return digits.slice(-4).padStart(4, '*');
}; 