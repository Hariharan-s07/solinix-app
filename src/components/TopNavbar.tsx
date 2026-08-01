import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useWindowDimensions, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColors, useTheme } from '../context/ThemeContext';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

const navLinks = [
  { name: 'Home', path: 'home' },
  { name: 'About Us', path: 'about' },
  { name: 'Services', path: 'services' },
  { name: 'Products', path: 'products' },
  { name: 'Portfolio', path: 'portfolio' },
  { name: 'Blog', path: 'blog' },
  { name: 'Contact', path: 'contact' },
];

export const TopNavbar = () => {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const colors = useThemeColors();
  const { theme, toggleTheme } = useTheme();

  const navigateTo = (path: string) => {
    setMobileMenuVisible(false);
    setActiveSection(path);
    if (typeof document !== 'undefined') {
      const el = document.getElementById(path);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
      {/* Logo Area */}
      <TouchableOpacity onPress={() => navigateTo('/')} style={styles.logoContainer}>
        <Text style={[styles.logoText, { color: colors.primary }]}>
          SOL<Text style={{ color: colors.secondary }}>INIX</Text>
        </Text>
        <Text style={[styles.logoSubtext, { color: colors.textLight }]}>SOFTWARE SOLUTIONS</Text>
      </TouchableOpacity>

      {/* Desktop Navigation */}
      {isDesktop ? (
        <View style={styles.desktopNav}>
          {navLinks.map((link) => {
            const isActive = activeSection === link.path;
            return (
              <TouchableOpacity key={link.name} onPress={() => navigateTo(link.path)} style={styles.navItem}>
                <Text style={[styles.navText, { color: colors.text }, isActive && { color: colors.secondary }]}>
                  {link.name}
                </Text>
                {isActive && <View style={[styles.activeIndicator, { backgroundColor: colors.secondary }]} />}
              </TouchableOpacity>
            );
          })}
          
          <TouchableOpacity onPress={toggleTheme} style={styles.themeToggle}>
             <Ionicons name={theme === 'dark' ? 'sunny' : 'moon'} size={24} color={colors.text} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.ctaButton, { backgroundColor: 'transparent', borderWidth: 2, borderColor: colors.text }]} onPress={() => navigateTo('contact')}>
            <Text style={[styles.ctaButtonText, { color: colors.text }]}>Get a Free Consultation</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={toggleTheme} style={[styles.themeToggle, { marginRight: spacing.m }]}>
             <Ionicons name={theme === 'dark' ? 'sunny' : 'moon'} size={24} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setMobileMenuVisible(true)} style={styles.hamburger}>
            <Ionicons name="menu" size={32} color={colors.primary} />
          </TouchableOpacity>
        </View>
      )}

      {/* Mobile Menu Modal */}
      <Modal visible={mobileMenuVisible} animationType="slide" transparent={true}>
        <View style={[styles.mobileMenuContainer, { backgroundColor: colors.card }]}>
          <View style={[styles.mobileMenuHeader, { borderBottomColor: colors.border }]}>
            <Text style={[styles.logoText, { color: colors.primary }]}>
              SOL<Text style={{ color: colors.secondary }}>INIX</Text>
            </Text>
            <TouchableOpacity onPress={() => setMobileMenuVisible(false)}>
              <Ionicons name="close" size={32} color={colors.primary} />
            </TouchableOpacity>
          </View>
          <View style={styles.mobileNavLinks}>
            {navLinks.map((link) => {
              const isActive = activeSection === link.path;
              return (
                <TouchableOpacity key={link.name} onPress={() => navigateTo(link.path)} style={[styles.mobileNavItem, { borderBottomColor: colors.border }]}>
                  <Text style={[styles.mobileNavText, { color: colors.text }, isActive && { color: colors.secondary }]}>
                    {link.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    borderBottomWidth: 1,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    zIndex: 100,
  },
  logoContainer: {
    justifyContent: 'center',
  },
  logoText: {
    ...typography.header,
    fontSize: 28,
    lineHeight: 32,
  },
  logoSubtext: {
    ...typography.caption,
    fontSize: 10,
    letterSpacing: 1,
  },
  desktopNav: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  navItem: {
    marginHorizontal: spacing.m,
    paddingVertical: spacing.s,
    position: 'relative',
  },
  navText: {
    ...typography.button,
    fontWeight: '500',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    borderRadius: 2,
  },
  themeToggle: {
    marginLeft: spacing.m,
    padding: spacing.xs,
  },
  ctaButton: {
    paddingVertical: spacing.s,
    paddingHorizontal: spacing.l,
    borderRadius: 20,
    marginLeft: spacing.l,
  },
  ctaButtonText: {
    ...typography.button,
    fontSize: 14,
  },
  hamburger: {
    padding: spacing.s,
  },
  mobileMenuContainer: {
    flex: 1,
    paddingTop: 40,
  },
  mobileMenuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.m,
    borderBottomWidth: 1,
  },
  mobileNavLinks: {
    padding: spacing.xl,
  },
  mobileNavItem: {
    paddingVertical: spacing.m,
    borderBottomWidth: 1,
  },
  mobileNavText: {
    ...typography.title,
    fontSize: 18,
  },
});
