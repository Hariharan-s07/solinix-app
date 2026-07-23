import { colors } from './colors';

export const typography = {
  header: {
    fontSize: 32,
    fontWeight: 'bold' as const,
    color: colors.primary,
  },
  title: {
    fontSize: 24,
    fontWeight: '600' as const,
    color: colors.primary,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: colors.text,
  },
  body: {
    fontSize: 16,
    fontWeight: 'normal' as const,
    color: colors.textLight,
  },
  caption: {
    fontSize: 14,
    fontWeight: 'normal' as const,
    color: colors.textLight,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: colors.white,
  },
};
