import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions, Image } from 'react-native';
import { useThemeColors } from '../../context/ThemeContext';
import { spacing, borderRadius } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { SectionTitle } from '../SectionTitle';

export const AboutSection = () => {
  const { width } = useWindowDimensions();
  const colors = useThemeColors();
  const isTablet = width > 768;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.maxWidthContainer}>
        <SectionTitle title="About Solinix" subtitle="OUR STORY" />
        <View style={[styles.aboutContainer, isTablet && { flexDirection: 'row' }]}>
          <View style={[styles.textContainer, isTablet && { flex: 1, paddingRight: spacing.xl }]}>
            <Text style={[styles.description, { color: colors.text }]}>
              Solinix Software Solutions was founded with a single mission: to build powerful, scalable, and beautiful digital products that transform businesses.
              {'\n\n'}
              We believe in the power of technology to automate workflows, increase revenue, and provide unparalleled user experiences. Our team of expert engineers, designers, and strategists work closely with our clients to understand their unique challenges and deliver custom-tailored solutions.
            </Text>
          </View>
          <View style={[styles.imageContainer, isTablet && { flex: 1 }]}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }} 
              style={styles.image} 
            />
          </View>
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
  aboutContainer: {
    marginTop: spacing.l,
    alignItems: 'center',
  },
  textContainer: {
    marginBottom: spacing.xl,
  },
  description: {
    ...typography.body,
    fontSize: 16,
    lineHeight: 26,
  },
  imageContainer: {
    width: '100%',
    height: 350,
    borderRadius: borderRadius.large,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  image: {
    width: '100%',
    height: '100%',
  }
});
