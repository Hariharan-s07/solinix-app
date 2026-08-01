import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';
import { colors } from '../theme/colors';
import { useThemeColors } from '../context/ThemeContext';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, align = 'left' }) => {
  const themeColors = useThemeColors();
  return (
    <View style={[styles.container, { alignItems: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start' }]}>
      {subtitle && <Text style={[styles.subtitle, { textAlign: align, color: themeColors.secondary }]}>{subtitle.toUpperCase()}</Text>}
      <Text style={[styles.title, { textAlign: align, color: themeColors.text }]}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.l,
  },
  title: {
    ...typography.title,
    marginTop: spacing.xs,
  },
  subtitle: {
    ...typography.caption,
    color: colors.secondary,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});
