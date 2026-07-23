import { Stack } from 'expo-router';
import { AppProviders } from '../src/context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { TopNavbar } from '../src/components/TopNavbar';
import { View } from 'react-native';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppProviders>
        <View style={{ flex: 1 }}>
          <TopNavbar />
          <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
            <Stack.Screen name="index" options={{ title: 'Home' }} />
            <Stack.Screen name="about" options={{ title: 'About Us' }} />
            <Stack.Screen name="services" options={{ title: 'Services' }} />
            <Stack.Screen name="products" options={{ title: 'Products' }} />
            <Stack.Screen name="portfolio" options={{ title: 'Portfolio' }} />
            <Stack.Screen name="blog" options={{ title: 'Blog' }} />
            <Stack.Screen name="contact" options={{ title: 'Contact' }} />
            <Stack.Screen name="settings" options={{ title: 'Settings' }} />
          </Stack>
        </View>
      </AppProviders>
    </GestureHandlerRootView>
  );
}
