import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions, Image } from 'react-native';
import { useThemeColors } from '../../context/ThemeContext';
import { spacing, borderRadius } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { SectionTitle } from '../SectionTitle';
import { Card } from '../Card';
import { mockServices } from '../../data/mockData';
import { Ionicons } from '@expo/vector-icons';

export const ServicesSection = () => {
  const { width } = useWindowDimensions();
  const colors = useThemeColors();
  const isTablet = width > 768;
  const isDesktop = width >= 1024;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.maxWidthContainer}>
        <SectionTitle title="Our Services" subtitle="WHAT WE DO" />
        <Text style={[styles.description, { color: colors.textLight }]}>
          We offer a comprehensive suite of digital services to help your business thrive in the modern landscape.
        </Text>
        
        <View style={[styles.grid, isTablet && { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }]}>
          {mockServices.map(service => (
            <Card key={service.id} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }, isTablet && { width: isDesktop ? '32%' : '48%' }]}>
              <Image source={{ uri: service.image }} style={styles.cardImage} resizeMode="cover" />
              <View style={[styles.iconContainer, { backgroundColor: `${colors.secondary}15` }]}>
                <Ionicons name={service.icon as any} size={32} color={colors.secondary} />
              </View>
              <View style={styles.cardContent}>
                <Text style={[styles.title, { color: colors.primary }]}>{service.title}</Text>
                <Text style={[styles.serviceDesc, { color: colors.textLight }]}>{service.description}</Text>
              </View>
            </Card>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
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
    marginBottom: spacing.l,
    alignItems: 'flex-start',
    borderWidth: 1,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: 180,
  },
  cardContent: {
    padding: spacing.xl,
    paddingTop: 0,
  },
  iconContainer: {
    padding: spacing.m,
    borderRadius: borderRadius.round,
    marginBottom: spacing.l,
    marginTop: spacing.xl,
    marginLeft: spacing.xl,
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
