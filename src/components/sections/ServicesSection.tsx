import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { SectionTitle } from '../SectionTitle';
import { Card } from '../Card';
import { mockServices } from '../../data/mockData';
import { Ionicons } from '@expo/vector-icons';
import { PrimaryButton } from '../PrimaryButton';

export const ServicesSection = () => {
  const { width } = useWindowDimensions();
  const isTablet = width > 768;
  const isDesktop = width >= 1024;

  return (
    <View style={styles.container}>
      <View style={styles.maxWidthContainer}>
        <SectionTitle title="Our Services" subtitle="WHAT WE DO" />
        <Text style={styles.description}>
          We offer a comprehensive suite of digital services to help your business thrive in the modern landscape.
        </Text>
        
        <View style={[styles.grid, isTablet && { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }]}>
          {mockServices.map(service => (
            <Card key={service.id} style={[styles.card, isTablet && { width: isDesktop ? '32%' : '48%' }]}>
              <View style={styles.iconContainer}>
                <Ionicons name={service.icon as any} size={32} color={colors.primary} />
              </View>
              <Text style={styles.title}>{service.title}</Text>
              <Text style={styles.serviceDesc}>{service.description}</Text>
            </Card>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    padding: spacing.xl,
    paddingVertical: spacing.xxl,
  },
  maxWidthContainer: {
    maxWidth: 1200,
    width: '100%',
    alignSelf: 'center',
  },
  description: {
    ...typography.body,
    marginBottom: spacing.xxl,
    maxWidth: 800,
  },
  grid: {
    // Mobile will default to column
  },
  card: {
    padding: spacing.xl,
    marginBottom: spacing.l,
    alignItems: 'flex-start',
  },
  iconContainer: {
    backgroundColor: '#F0E6FF',
    padding: spacing.m,
    borderRadius: borderRadius.round,
    marginBottom: spacing.l,
  },
  title: {
    ...typography.title,
    fontSize: 20,
    marginBottom: spacing.s,
  },
  serviceDesc: {
    ...typography.body,
    fontSize: 15,
    lineHeight: 22,
  },
});
