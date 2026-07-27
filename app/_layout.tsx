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
            <Stack.Screen name="settings" options={{ title: 'Settings' }} />
          </Stack>
        </View>
      </AppProviders>
    </GestureHandlerRootView>
  );
}
