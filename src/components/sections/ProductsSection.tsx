import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { SectionTitle } from '../SectionTitle';
import { Card } from '../Card';
import { GradientButton } from '../GradientButton';
import { mockProducts } from '../../data/mockData';
import { Ionicons } from '@expo/vector-icons';

export const ProductsSection = () => {
  const { width } = useWindowDimensions();
  const isTablet = width > 768;
  const isDesktop = width >= 1024;

  return (
    <View style={styles.container}>
      <View style={styles.maxWidthContainer}>
        <SectionTitle title="Our Flagship Products" subtitle="PRODUCTS" />
        <Text style={styles.description}>
          Discover our suite of powerful SaaS products designed to streamline your operations and boost productivity.
        </Text>
        
        <View style={[styles.grid, isTablet && { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }]}>
          {mockProducts.map(product => (
            <Card key={product.id} style={[styles.card, isTablet && { width: isDesktop ? '32%' : '48%' }]}>
              <View style={styles.header}>
                <View style={styles.iconContainer}>
                  <Ionicons name={product.icon as any} size={32} color={colors.secondary} />
                </View>
                <Text style={styles.title}>{product.name || product.title}</Text>
              </View>
              <Text style={styles.productDesc}>{product.tagline || product.description}</Text>
              <GradientButton title="Learn More" onPress={() => {}} style={styles.button} />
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
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.m,
  },
  iconContainer: {
    backgroundColor: 'rgba(123, 77, 255, 0.1)',
    padding: spacing.s,
    borderRadius: borderRadius.round,
    marginRight: spacing.m,
  },
  title: {
    ...typography.title,
    fontSize: 22,
    flex: 1,
  },
  productDesc: {
    ...typography.body,
    marginBottom: spacing.xl,
    fontSize: 15,
    lineHeight: 22,
  },
  button: {
    width: '100%',
  }
});
