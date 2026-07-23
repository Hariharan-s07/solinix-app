import React from 'react';
import { View, Text, StyleSheet, ScrollView, useWindowDimensions } from 'react-native';
import { colors } from '../src/theme/colors';
import { spacing, borderRadius } from '../src/theme/spacing';
import { typography } from '../src/theme/typography';
import { SectionTitle } from '../src/components/SectionTitle';
import { Card } from '../src/components/Card';
import { mockServices } from '../src/data/mockData';
import { Ionicons } from '@expo/vector-icons';
import { PrimaryButton } from '../src/components/PrimaryButton';

export default function ServicesScreen() {
  const { width } = useWindowDimensions();
  const isTablet = width > 768;
  const isDesktop = width >= 1024;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.maxWidthContainer}>
        <SectionTitle title="Our Services" subtitle="WHAT WE DO" />
        <Text style={styles.description}>
          We offer a comprehensive suite of digital services to help your business thrive in the modern landscape.
        </Text>
        
        <View style={[styles.grid, isTablet && { flexDirection: 'row', flexWrap: 'wrap' }]}>
          {mockServices.map(service => (
            <Card key={service.id} style={[styles.card, isTablet && { width: isDesktop ? '31%' : '48%', margin: '1%' }]}>
              <View style={styles.iconContainer}>
                <Ionicons name={service.icon as any} size={32} color={colors.primary} />
              </View>
              <Text style={styles.title}>{service.title}</Text>
              <Text style={styles.serviceDesc}>{service.description}</Text>
            </Card>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.xl,
    paddingBottom: spacing.xxxl,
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
    gap: spacing.m,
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
  button: {
    alignSelf: 'flex-start',
  },
});
