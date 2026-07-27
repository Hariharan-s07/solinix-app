import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

export const BlogSection = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Blog Coming Soon</Text>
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
