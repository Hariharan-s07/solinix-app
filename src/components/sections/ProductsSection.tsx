import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions, Image, Linking } from 'react-native';
import { useThemeColors } from '../../context/ThemeContext';
import { spacing, borderRadius } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { SectionTitle } from '../SectionTitle';
import { Card } from '../Card';
import { GradientButton } from '../GradientButton';
import { mockProducts } from '../../data/mockData';
import { Ionicons } from '@expo/vector-icons';

export const ProductsSection = () => {
  const { width } = useWindowDimensions();
  const colors = useThemeColors();
  const isTablet = width > 768;
  const isDesktop = width >= 1024;

  const handleLearnMore = (url: string | null) => {
    if (url) {
      Linking.openURL(url);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.maxWidthContainer}>
        <SectionTitle title="Our Flagship Products" subtitle="PRODUCTS" />
        <Text style={[styles.description, { color: colors.textLight }]}>
          Discover our suite of powerful SaaS products designed to streamline your operations and boost productivity.
        </Text>
        
        <View style={[styles.grid, isTablet && { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }]}>
          {mockProducts.map(product => (
            <Card key={product.id} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }, isTablet && { width: isDesktop ? '32%' : '48%' }]}>
              {product.image && (
                <View style={styles.imageContainer}>
                   <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
                </View>
              )}
              <View style={styles.header}>
                <View style={[styles.iconContainer, { backgroundColor: `${colors.secondary}15` }]}>
                  <Ionicons name={product.icon as any} size={24} color={colors.secondary} />
                </View>
                <View style={styles.titleContainer}>
                  <Text style={[styles.title, { color: colors.primary }]}>{product.name}</Text>
                  <Text style={[styles.tagline, { color: colors.secondary }]}>{product.tagline}</Text>
                </View>
              </View>
              <Text style={[styles.productDesc, { color: colors.textLight }]}>{product.description}</Text>
              
              <View style={styles.featuresList}>
                {product.features.slice(0, 3).map((feature, idx) => (
                  <View key={idx} style={styles.featureItem}>
                    <Ionicons name="checkmark-circle" size={16} color={colors.success} />
                    <Text style={[styles.featureText, { color: colors.text }]}>{feature}</Text>
                  </View>
                ))}
              </View>

              {product.link && (
                <GradientButton title="Learn More" onPress={() => handleLearnMore(product.link)} style={styles.button} />
              )}
              {!product.link && (
                <View style={[styles.comingSoonContainer, { backgroundColor: colors.border }]}>
                  <Text style={[styles.comingSoonText, { color: colors.textLight }]}>Coming Soon</Text>
                </View>
              )}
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
    padding: spacing.xl,
    marginBottom: spacing.l,
    justifyContent: 'flex-start',
    borderWidth: 1,
  },
  imageContainer: {
    width: '100%',
    height: 180,
    borderRadius: borderRadius.medium,
    overflow: 'hidden',
    marginBottom: spacing.l,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.m,
  },
  iconContainer: {
    padding: spacing.s,
    borderRadius: borderRadius.round,
    marginRight: spacing.m,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    ...typography.title,
    fontSize: 20,
    marginBottom: 2,
  },
  tagline: {
    ...typography.caption,
    fontWeight: '600',
  },
  productDesc: {
    ...typography.body,
    marginBottom: spacing.m,
    fontSize: 14,
    lineHeight: 20,
  },
  featuresList: {
    marginBottom: spacing.l,
    marginTop: spacing.s,
    flex: 1,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureText: {
    marginLeft: spacing.s,
    fontSize: 13,
  },
  button: {
    width: '100%',
    marginTop: 'auto',
  },
  comingSoonContainer: {
    width: '100%',
    padding: 14,
    borderRadius: borderRadius.medium,
    alignItems: 'center',
    marginTop: 'auto',
  },
  comingSoonText: {
    fontWeight: '600',
  }
});
