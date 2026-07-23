import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, Easing, withDelay } from 'react-native-reanimated';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';

// A simple animated counter using Reanimated
// Reanimated 3+ doesn't natively support text transitions easily without ReText, 
// but we can animate opacity/scale as a substitute if complex text interpolation isn't used, 
// or implement a basic ticker. For this requirement, we will use a scale/fade up animation for the number.

interface AnimatedCounterProps {
  value: string;
  label: string;
  delay?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ value, label, delay = 0 }) => {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(1, { duration: 800, easing: Easing.out(Easing.exp) }));
    translateY.value = withDelay(delay, withTiming(0, { duration: 800, easing: Easing.out(Easing.exp) }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ translateY: translateY.value }],
    };
  });

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 16,
  },
  value: {
    ...typography.header,
    color: colors.primary,
    marginBottom: 4,
  },
  label: {
    ...typography.caption,
    fontWeight: '600',
    color: colors.textLight,
    textTransform: 'uppercase',
  },
});
