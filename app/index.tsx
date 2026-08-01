import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, useWindowDimensions, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeColors } from '../src/context/ThemeContext';
import { spacing, borderRadius } from '../src/theme/spacing';
import { typography } from '../src/theme/typography';
import { PrimaryButton } from '../src/components/PrimaryButton';
import { GradientButton } from '../src/components/GradientButton';
import { AnimatedCounter } from '../src/components/AnimatedCounter';
import { mockStats } from '../src/data/mockData';

// Import our sections
import { AboutSection } from '../src/components/sections/AboutSection';
import { ServicesSection } from '../src/components/sections/ServicesSection';
import { TechnologiesSection } from '../src/components/sections/TechnologiesSection';
import { WhyChooseUsSection } from '../src/components/sections/WhyChooseUsSection';
import { ProductsSection } from '../src/components/sections/ProductsSection';
import { PortfolioSection } from '../src/components/sections/PortfolioSection';
import { BlogSection } from '../src/components/sections/BlogSection';
import { ContactSection } from '../src/components/sections/ContactSection';

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const colors = useThemeColors();
  const isTablet = width > 768;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        
        {/* Hero Section */}
        <View nativeID="home">
          <LinearGradient
            colors={[colors.gradientStart, colors.gradientEnd]}
            style={styles.heroSection}
          >
            <View style={[styles.maxWidthContainer, isTablet && { flexDirection: 'row', alignItems: 'center' }]}>
              <View style={[styles.heroTextContainer, isTablet && { flex: 1, paddingRight: spacing.xl }]}>
                <View style={[styles.badge, { backgroundColor: colors.secondary + '15', borderColor: colors.secondary + '30' }]}>
                  <Text style={[styles.badgeText, { color: colors.secondary }]}>🚀 Leading Software Solutions</Text>
                </View>
                <Text style={[styles.heroTitle, { color: colors.primary }]}>
                  Building Digital Solutions{'\n'}
                  That Drive Business Growth
                </Text>
                <Text style={[styles.heroDescription, { color: colors.text }]}>
                  We build innovative software, mobile applications, websites and run digital marketing campaigns that help businesses grow, automate and succeed.
                </Text>
                <View style={styles.heroButtons}>
                  <GradientButton title="Explore Services" onPress={() => {
                    if (typeof document !== 'undefined') document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                  }} style={styles.heroButton} />
                  <PrimaryButton title="Our Products" onPress={() => {
                    if (typeof document !== 'undefined') document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                  }} style={[styles.heroButton, styles.secondaryHeroButton]} />
                </View>
              </View>
              <View style={[styles.heroImageContainer, isTablet && { flex: 1 }]}>
                <Image 
                  source={{ uri: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }} 
                  style={styles.heroImage} 
                  resizeMode="cover" 
                />
              </View>
            </View>
          </LinearGradient>
        </View>

        <TechnologiesSection />

        <View nativeID="about">
          <AboutSection />
        </View>

        <WhyChooseUsSection />

        <View nativeID="services">
          <ServicesSection />
        </View>

        <View nativeID="products">
          <ProductsSection />
        </View>

        <View nativeID="portfolio">
          <PortfolioSection />
        </View>

        {/* Stats Section */}
        <LinearGradient
          colors={[colors.primary, colors.secondary]}
          style={styles.statsSection}
        >
          <View style={[styles.maxWidthContainer, styles.statsGrid, isTablet && { flexDirection: 'row', justifyContent: 'space-around' }]}>
            {mockStats.map((stat, index) => (
              <View key={stat.id} style={[styles.statItem, !isTablet && { width: '48%', marginBottom: spacing.l }]}>
                <AnimatedCounter value={stat.value} label={stat.label} delay={index * 200} />
              </View>
            ))}
          </View>
        </LinearGradient>

        <View nativeID="blog">
          <BlogSection />
        </View>

        <View nativeID="contact">
          <ContactSection />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xxl,
  },
  maxWidthContainer: {
    maxWidth: 1200,
    width: '100%',
    alignSelf: 'center',
  },
  heroSection: {
    padding: spacing.xl,
    paddingVertical: spacing.xxxl,
    paddingTop: 80, // Add more padding top for a spacious look
  },
  heroTextContainer: {
    marginBottom: spacing.xl,
    alignItems: 'flex-start',
  },
  badge: {
    paddingHorizontal: spacing.m,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.round,
    borderWidth: 1,
    marginBottom: spacing.l,
  },
  badgeText: {
    ...typography.caption,
    fontWeight: 'bold',
  },
  heroTitle: {
    ...typography.header,
    fontSize: 46,
    lineHeight: 56,
    marginBottom: spacing.m,
  },
  heroDescription: {
    ...typography.body,
    fontSize: 18,
    lineHeight: 28,
    marginBottom: spacing.l,
    maxWidth: 600,
  },
  heroButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  heroButton: {
    marginRight: spacing.m,
    marginBottom: spacing.s,
    minWidth: 160,
  },
  secondaryHeroButton: {
    borderWidth: 2,
  },
  heroImageContainer: {
    width: '100%',
    height: 400,
    marginTop: spacing.xl,
    borderRadius: borderRadius.large,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 10,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  statsSection: {
    padding: spacing.xxl,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
  },
});
