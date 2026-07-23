import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useWindowDimensions, Modal } from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Products', path: '/products' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

export const TopNavbar = () => {
  const { width } = useWindowDimensions();
  const router = useRouter();
  const pathname = usePathname();
  const isDesktop = width >= 768;
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);

  const navigateTo = (path: string) => {
    setMobileMenuVisible(false);
    // Use setTimeout to allow modal to close smoothly before navigation on mobile
    setTimeout(() => {
      router.push(path as any);
    }, 100);
  };

  return (
    <View style={styles.container}>
      {/* Logo Area */}
      <TouchableOpacity onPress={() => navigateTo('/')} style={styles.logoContainer}>
        <Text style={styles.logoText}>
          SOL<Text style={{ color: colors.secondary }}>INIX</Text>
        </Text>
        <Text style={styles.logoSubtext}>SOFTWARE SOLUTIONS</Text>
      </TouchableOpacity>

      {/* Desktop Navigation */}
      {isDesktop ? (
        <View style={styles.desktopNav}>
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <TouchableOpacity key={link.name} onPress={() => navigateTo(link.path)} style={styles.navItem}>
                <Text style={[styles.navText, isActive && styles.navTextActive]}>
                  {link.name}
                </Text>
                {isActive && <View style={styles.activeIndicator} />}
              </TouchableOpacity>
            );
          })}
          <TouchableOpacity style={styles.ctaButton} onPress={() => navigateTo('/contact')}>
            <Text style={styles.ctaButtonText}>Get a Free Consultation</Text>
          </TouchableOpacity>
        </View>
      ) : (
        /* Mobile Hamburger Icon */
        <TouchableOpacity onPress={() => setMobileMenuVisible(true)} style={styles.hamburger}>
          <Ionicons name="menu" size={32} color={colors.primary} />
        </TouchableOpacity>
      )}

      {/* Mobile Menu Modal */}
      <Modal visible={mobileMenuVisible} animationType="slide" transparent={true}>
        <View style={styles.mobileMenuContainer}>
          <View style={styles.mobileMenuHeader}>
            <Text style={styles.logoText}>
              SOL<Text style={{ color: colors.secondary }}>INIX</Text>
            </Text>
            <TouchableOpacity onPress={() => setMobileMenuVisible(false)}>
              <Ionicons name="close" size={32} color={colors.primary} />
            </TouchableOpacity>
          </View>
          <View style={styles.mobileNavLinks}>
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <TouchableOpacity key={link.name} onPress={() => navigateTo(link.path)} style={styles.mobileNavItem}>
                  <Text style={[styles.mobileNavText, isActive && styles.mobileNavTextActive]}>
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
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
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
    color: colors.primary,
    lineHeight: 32,
  },
  logoSubtext: {
    ...typography.caption,
    fontSize: 10,
    color: colors.textLight,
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
    color: colors.text,
    fontWeight: '500',
  },
  navTextActive: {
    color: colors.secondary,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: colors.secondary,
    borderRadius: 2,
  },
  ctaButton: {
    backgroundColor: colors.secondary,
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
    backgroundColor: colors.white,
    paddingTop: 40,
  },
  mobileMenuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.m,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  mobileNavLinks: {
    padding: spacing.xl,
  },
  mobileNavItem: {
    paddingVertical: spacing.m,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  mobileNavText: {
    ...typography.title,
    fontSize: 18,
    color: colors.text,
  },
  mobileNavTextActive: {
    color: colors.secondary,
  },
});
