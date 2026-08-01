import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, useWindowDimensions } from 'react-native';
import { useThemeColors } from '../../context/ThemeContext';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { SectionTitle } from '../SectionTitle';

const filters = ['All', 'Web', 'Mobile', 'UI Design', 'Branding'];

const mockPortfolio = [
  { id: '1', title: 'E-Commerce App', tech: 'React Native', category: 'Mobile', image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: '2', title: 'Corporate Website', tech: 'Next.js', category: 'Web', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: '3', title: 'Fintech Dashboard', tech: 'React', category: 'UI Design', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: '4', title: 'Brand Identity', tech: 'Illustrator', category: 'Branding', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: '5', title: 'Food Delivery App', tech: 'Flutter', category: 'Mobile', image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: '6', title: 'Real Estate Portal', tech: 'Vue.js', category: 'Web', image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
];

export const PortfolioSection = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const { width } = useWindowDimensions();
  const themeColors = useThemeColors();
  const isTablet = width > 768;
  const isDesktop = width >= 1024;

  const filteredProjects = activeFilter === 'All' 
    ? mockPortfolio 
    : mockPortfolio.filter(p => p.category === activeFilter);

  return (
    <View style={[styles.container, { backgroundColor: themeColors.background }]}>
      <View style={styles.maxWidthContainer}>
        <SectionTitle title="Our Work" subtitle="PORTFOLIO" />
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
          {filters.map(filter => (
            <TouchableOpacity 
              key={filter} 
              style={[
                styles.filterBtn, 
                { backgroundColor: themeColors.card, borderColor: themeColors.border },
                activeFilter === filter && { backgroundColor: themeColors.primary, borderColor: themeColors.primary }
              ]}
              onPress={() => setActiveFilter(filter)}
            >
              <Text style={[
                styles.filterText, 
                { color: themeColors.text },
                activeFilter === filter && styles.activeFilterText
              ]}>
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={[styles.grid, isTablet && { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }]}>
          {filteredProjects.map(project => (
            <View key={project.id} style={[styles.projectCard, { backgroundColor: themeColors.card }, isTablet && { width: isDesktop ? '32%' : '48%' }]}>
              <Image source={{ uri: project.image }} style={styles.projectImage} resizeMode="cover" />
              <View style={styles.projectInfo}>
                <Text style={[styles.projectTitle, { color: themeColors.text }]}>{project.title}</Text>
                <Text style={[styles.projectTech, { color: themeColors.secondary }]}>{project.tech}</Text>
              </View>
            </View>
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
  filterContainer: {
    marginBottom: spacing.xl,
    flexDirection: 'row',
  },
  filterBtn: {
    paddingHorizontal: spacing.l,
    paddingVertical: spacing.s,
    borderRadius: borderRadius.round,
    backgroundColor: colors.white,
    marginRight: spacing.s,
    borderWidth: 1,
    borderColor: colors.border,
  },
  activeFilterBtn: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterText: {
    ...typography.button,
    color: colors.text,
  },
  activeFilterText: {
    color: colors.white,
  },
  grid: {
    // Mobile will default to column
  },
  projectCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.medium,
    overflow: 'hidden',
    marginBottom: spacing.l,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  projectImage: {
    width: '100%',
    height: 220,
  },
  projectInfo: {
    padding: spacing.l,
  },
  projectTitle: {
    ...typography.title,
    fontSize: 20,
    marginBottom: spacing.xs,
  },
  projectTech: {
    ...typography.caption,
    color: colors.secondary,
    fontWeight: 'bold',
  }
});
