export const lightColors = {
  primary: '#0F172A', // Deep modern navy
  secondary: '#6366F1', // Vibrant indigo
  background: '#F8FAFC', // Slate light background
  card: '#FFFFFF',
  white: '#FFFFFF',
  black: '#000000',
  text: '#1E293B',
  textLight: '#64748B',
  border: '#E2E8F0',
  error: '#EF4444',
  success: '#22C55E',
  gradientStart: 'rgba(255,255,255,0.95)',
  gradientEnd: 'rgba(248,250,252,0.95)',
};

export const darkColors = {
  primary: '#6366F1', // Indigo acts as primary action color in dark mode
  secondary: '#818CF8', // Lighter indigo
  background: '#0F172A', // Deep slate dark background
  card: '#1E293B',
  white: '#FFFFFF',
  black: '#000000',
  text: '#F8FAFC',
  textLight: '#94A3B8',
  border: '#334155',
  error: '#F87171',
  success: '#4ADE80',
  gradientStart: 'rgba(15,23,42,0.95)',
  gradientEnd: 'rgba(30,41,59,0.95)',
};

// We will keep the default `colors` export as lightColors for components that haven't migrated yet
export const colors = lightColors;
