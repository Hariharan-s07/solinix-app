import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../src/theme/colors';

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Settings Coming Soon</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  text: { fontSize: 20, color: colors.primary, fontWeight: 'bold' }
});
