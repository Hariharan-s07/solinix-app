import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColors } from '../../context/ThemeContext';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

const reasons = [
  {
    title: 'Expert Team',
    description: 'Our team of seasoned developers and designers ensure top-notch delivery.',
    icon: 'people-circle-outline',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80'
  },
  {
    title: 'Fast Delivery',
    description: 'We follow agile methodologies to deliver your projects on time, every time.',
    icon: 'time-outline',
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=600&q=80'
  },
  {
    title: 'Scalable Architecture',
    description: 'We build solutions that scale with your business growth without friction.',
    icon: 'analytics-outline',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80'
  },
  {
    title: '24/7 Support',
    description: 'Our dedicated support team is always available to help you succeed.',
    icon: 'headset-outline',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80'
  }
];

export const WhyChooseUsSection = () => {
  const { width } = useWindowDimensions();
  const colors = useThemeColors();
  const isTablet = width > 768;

  return (
    <View style={[styles.section, { backgroundColor: colors.background }]}>
      <View style={styles.maxWidthContainer}>
        <View style={styles.headerContainer}>
          <Text style={[styles.subtitle, { color: colors.secondary }]}>WHY CHOOSE US</Text>
          <Text style={[styles.title, { color: colors.primary }]}>Your Partner in Digital Transformation</Text>
          <Text style={[styles.description, { color: colors.textLight }]}>
            We don't just write code; we solve business problems. Here's why leading brands trust Solinix.
          </Text>
        </View>

        <View style={[styles.grid, isTablet && styles.gridTablet]}>
          {reasons.map((reason, index) => (
            <View 
              key={index} 
              style={[
                styles.card, 
                { backgroundColor: colors.card, borderColor: colors.border },
                isTablet && { width: '48%' }
              ]}
            >
              <Image source={{ uri: reason.image }} style={styles.cardImage} resizeMode="cover" />
              <View style={styles.cardContent}>
                <View style={[styles.iconContainer, { backgroundColor: colors.secondary + '15' }]}>
                  <Ionicons name={reason.icon as any} size={32} color={colors.secondary} />
                </View>
                <Text style={[styles.cardTitle, { color: colors.primary }]}>{reason.title}</Text>
                <Text style={[styles.cardDescription, { color: colors.textLight }]}>{reason.description}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    paddingVertical: spacing.xxxl,
    paddingHorizontal: spacing.xl,
  },
  maxWidthContainer: {
    maxWidth: 1200,
    width: '100%',
    alignSelf: 'center',
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  subtitle: {
    ...typography.caption,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: spacing.s,
  },
  title: {
    ...typography.header,
    textAlign: 'center',
    marginBottom: spacing.m,
  },
  description: {
    ...typography.body,
    textAlign: 'center',
    maxWidth: 700,
  },
  grid: {
    flexDirection: 'column',
    gap: spacing.l,
  },
  gridTablet: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    borderRadius: borderRadius.large,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: spacing.m,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: 160,
  },
  cardContent: {
    padding: spacing.xl,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.medium,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.l,
  },
  cardTitle: {
    ...typography.title,
    fontSize: 20,
    marginBottom: spacing.s,
  },
  cardDescription: {
    ...typography.body,
    lineHeight: 24,
  },
});
