import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, useWindowDimensions, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { colors } from '../src/theme/colors';
import { spacing, borderRadius } from '../src/theme/spacing';
import { typography } from '../src/theme/typography';

import { PrimaryButton } from '../src/components/PrimaryButton';
import { GradientButton } from '../src/components/GradientButton';
import { Card } from '../src/components/Card';
import { SectionTitle } from '../src/components/SectionTitle';
import { AnimatedCounter } from '../src/components/AnimatedCounter';

import { mockServices, mockStats } from '../src/data/mockData';

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const isTablet = width > 768;
  const isDesktop = width >= 1024;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        
        {/* Hero Section */}
        <LinearGradient
          colors={['rgba(255,255,255,0.9)', 'rgba(247,248,252,0.95)']}
          style={styles.heroSection}
        >
          <View style={[styles.maxWidthContainer, isTablet && { flexDirection: 'row', alignItems: 'center' }]}>
            <View style={[styles.heroTextContainer, isTablet && { flex: 1, paddingRight: spacing.xl }]}>
              <Text style={styles.heroTitle}>
                Building Digital Solutions{'\n'}
                <Text style={{ color: colors.secondary }}>That Drive Business Growth</Text>
              </Text>
              <Text style={styles.heroDescription}>
                We build innovative software, mobile applications, websites and run digital marketing campaigns that help businesses grow, automate and succeed.
              </Text>
              <View style={styles.heroButtons}>
                <GradientButton title="Explore Services" onPress={() => router.push('/services')} style={styles.heroButton} />
                <PrimaryButton title="Our Products" onPress={() => router.push('/products')} style={[styles.heroButton, styles.secondaryHeroButton]} />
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

        {/* Who We Are */}
        <View style={styles.section}>
          <View style={styles.maxWidthContainer}>
            <SectionTitle title="A Technology & Digital Solutions Company" subtitle="WHO WE ARE" />
            <Text style={styles.sectionDescription}>
              We help startups, SMBs and enterprises transform their ideas into powerful digital products. From strategy and design to development, marketing and support - we do it all.
            </Text>
            <View style={[styles.featuresGrid, isTablet && { flexDirection: 'row', flexWrap: 'wrap' }]}>
              <Card style={[styles.featureCard, isTablet && { width: '31%', marginHorizontal: '1%' }]}>
                <View style={styles.iconContainer}>
                  <Ionicons name="bulb-outline" size={32} color={colors.secondary} />
                </View>
                <Text style={styles.cardTitle}>Innovation</Text>
                <Text style={styles.cardDescription}>We leverage the latest technologies to build future-ready solutions.</Text>
              </Card>
              <Card style={[styles.featureCard, isTablet && { width: '31%', marginHorizontal: '1%' }]}>
                <View style={styles.iconContainer}>
                  <Ionicons name="shield-checkmark-outline" size={32} color={colors.secondary} />
                </View>
                <Text style={styles.cardTitle}>Quality</Text>
                <Text style={styles.cardDescription}>We follow best practices to deliver secure, scalable and reliable products.</Text>
              </Card>
              <Card style={[styles.featureCard, isTablet && { width: '31%', marginHorizontal: '1%' }]}>
                <View style={styles.iconContainer}>
                  <Ionicons name="hand-left-outline" size={32} color={colors.secondary} />
                </View>
                <Text style={styles.cardTitle}>Partnership</Text>
                <Text style={styles.cardDescription}>We believe in long-term partnerships and shared success.</Text>
              </Card>
            </View>
          </View>
        </View>

        {/* Services Section */}
        <View style={styles.sectionGray}>
          <View style={styles.maxWidthContainer}>
            <SectionTitle title="End-to-End Solutions for Your Business" subtitle="OUR SERVICES" align="center" />
            <View style={styles.servicesGrid}>
              {mockServices.map((service) => (
                <Card key={service.id} style={[styles.serviceCard, isTablet && { width: isDesktop ? '31%' : '48%', margin: '1%' }]}>
                  <View style={styles.iconContainerLarge}>
                    <Ionicons name={service.icon} size={40} color={colors.primary} />
                  </View>
                  <Text style={styles.serviceTitle}>{service.title}</Text>
                  <Text style={styles.serviceDescription}>{service.description}</Text>
                </Card>
              ))}
            </View>
          </View>
        </View>

        {/* Stats Section */}
        <LinearGradient
          colors={[colors.primary, '#1a3c8e']}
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
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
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
  },
  heroContent: {
    alignItems: 'center',
  },
  heroTextContainer: {
    marginBottom: spacing.xl,
  },
  heroTitle: {
    ...typography.header,
    fontSize: 42,
    lineHeight: 52,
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
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  heroImageContainer: {
    width: '100%',
    height: 350,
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
  section: {
    padding: spacing.xl,
    backgroundColor: colors.white,
  },
  sectionGray: {
    padding: spacing.xl,
    backgroundColor: colors.background,
  },
  sectionDescription: {
    ...typography.body,
    marginBottom: spacing.xl,
    maxWidth: 800,
  },
  featuresGrid: {
    marginTop: spacing.m,
  },
  featureCard: {
    alignItems: 'flex-start',
    padding: spacing.xl,
    marginBottom: spacing.m,
  },
  iconContainer: {
    backgroundColor: '#F0E6FF',
    padding: spacing.m,
    borderRadius: borderRadius.round,
    marginBottom: spacing.m,
  },
  iconContainerLarge: {
    marginBottom: spacing.m,
    padding: spacing.m,
    backgroundColor: '#F0E6FF',
    borderRadius: borderRadius.round,
  },
  cardTitle: {
    ...typography.title,
    fontSize: 22,
    marginBottom: spacing.s,
  },
  cardDescription: {
    ...typography.body,
    fontSize: 15,
    lineHeight: 22,
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: spacing.l,
  },
  serviceCard: {
    width: '100%',
    marginBottom: spacing.l,
    alignItems: 'center',
    textAlign: 'center',
    padding: spacing.xl,
  },
  serviceTitle: {
    ...typography.title,
    fontSize: 20,
    marginBottom: spacing.s,
    textAlign: 'center',
  },
  serviceDescription: {
    ...typography.body,
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  statsSection: {
    padding: spacing.xxl,
    marginTop: spacing.l,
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
