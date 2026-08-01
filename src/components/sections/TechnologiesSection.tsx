import React, { useEffect } from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColors } from '../../context/ThemeContext';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

const technologies = [
  { name: 'React Native', icon: 'logo-react', color: '#61DAFB' },
  { name: 'Node.js', icon: 'logo-nodejs', color: '#339933' },
  { name: 'AWS', icon: 'logo-amazon', color: '#FF9900' },
  { name: 'Firebase', icon: 'logo-firebase', color: '#FFCA28' },
  { name: 'Figma', icon: 'logo-figma', color: '#F24E1E' },
  { name: 'Apple', icon: 'logo-apple', color: '#000000' },
  { name: 'Android', icon: 'logo-android', color: '#3DDC84' },
];

// Duplicate the array to create a seamless looping effect
const animatedTechnologies = [...technologies, ...technologies, ...technologies, ...technologies];

export const TechnologiesSection = () => {
  const { width } = useWindowDimensions();
  const colors = useThemeColors();

  const translateX = useSharedValue(0);

  useEffect(() => {
    // Scroll the entire width of one set of items, then it repeats seamlessly
    // The width calculation here is approximate. A better approach is to scroll a large amount over a long time.
    translateX.value = withRepeat(
      withTiming(-2000, { duration: 30000, easing: Easing.linear }),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View style={[styles.section, { backgroundColor: colors.card, borderTopColor: colors.border, borderBottomColor: colors.border }]}>
      <View style={styles.container}>
        <Text style={[styles.title, { color: colors.textLight }]}>POWERED BY MODERN TECHNOLOGIES</Text>
        
        <View style={styles.marqueeContainer}>
          <Animated.View style={[styles.scrollContent, animatedStyle]}>
            {animatedTechnologies.map((tech, index) => (
              <View key={index} style={[styles.techItem, { backgroundColor: colors.background, borderColor: colors.border }]}>
                <Ionicons name={tech.icon as any} size={28} color={tech.color} />
                <Text style={[styles.techName, { color: colors.text }]}>{tech.name}</Text>
              </View>
            ))}
          </Animated.View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    paddingVertical: spacing.xl,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  container: {
    width: '100%',
    paddingTop: spacing.m,
  },
  title: {
    ...typography.caption,
    textAlign: 'center',
    marginBottom: spacing.l,
    letterSpacing: 2,
    fontWeight: 'bold',
  },
  marqueeContainer: {
    overflow: 'hidden',
    width: '100%',
  },
  scrollContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: spacing.s,
    width: 4000, // Large enough width to hold duplicated items
  },
  techItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.l,
    paddingVertical: spacing.m,
    marginRight: spacing.m,
    borderRadius: borderRadius.round,
    borderWidth: 1,
  },
  techName: {
    ...typography.button,
    marginLeft: spacing.s,
    fontWeight: '500',
  },
});
