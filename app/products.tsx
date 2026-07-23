import React from 'react';
import { View, Text, StyleSheet, ScrollView, useWindowDimensions } from 'react-native';
import { colors } from '../src/theme/colors';
import { spacing, borderRadius } from '../src/theme/spacing';
import { typography } from '../src/theme/typography';
import { SectionTitle } from '../src/components/SectionTitle';
import { Card } from '../src/components/Card';
import { GradientButton } from '../src/components/GradientButton';
import { mockProducts } from '../src/data/mockData';
import { Ionicons } from '@expo/vector-icons';

export default function ProductsScreen() {
  const { width } = useWindowDimensions();
  const isTablet = width > 768;
  const isDesktop = width >= 1024;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.maxWidthContainer}>
        <SectionTitle title="Our Flagship Products" subtitle="PRODUCTS" />
        <Text style={styles.description}>
          Discover our suite of powerful SaaS products designed to streamline your operations and boost productivity.
        </Text>
        
        <View style={[styles.grid, isTablet && { flexDirection: 'row', flexWrap: 'wrap' }]}>
          {mockProducts.map(product => (
            <Card key={product.id} style={[styles.card, isTablet && { width: isDesktop ? '31%' : '48%', margin: '1%' }]}>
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
