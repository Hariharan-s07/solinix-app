import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useThemeColors } from '../../context/ThemeContext';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

export const BlogSection = () => {
  const themeColors = useThemeColors();
  return (
    <View style={[styles.container, { backgroundColor: themeColors.background }]}>
      <Text style={[styles.text, { color: themeColors.primary }]}>Blog Coming Soon</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    padding: spacing.xl,
    paddingVertical: 100, // Make it tall enough to see
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    color: colors.primary,
    fontWeight: 'bold',
  }
});
