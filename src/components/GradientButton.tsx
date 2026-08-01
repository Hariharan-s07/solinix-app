import React from 'react';
import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps, View } from 'react-native';
import { useThemeColors } from '../context/ThemeContext';
import { spacing, borderRadius } from '../theme/spacing';
import { typography } from '../theme/typography';

interface GradientButtonProps extends TouchableOpacityProps {
  title: string;
}

export const GradientButton: React.FC<GradientButtonProps> = ({ title, style, ...props }) => {
  const themeColors = useThemeColors();
  return (
    <TouchableOpacity activeOpacity={0.8} style={[styles.container, style]} {...props}>
      <View style={[styles.button, { borderColor: themeColors.text }]}>
        <Text style={[styles.text, { color: themeColors.text }]}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.medium,
    overflow: 'hidden',
  },
  button: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    paddingVertical: spacing.m,
    paddingHorizontal: spacing.l,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    ...typography.button,
  },
});
