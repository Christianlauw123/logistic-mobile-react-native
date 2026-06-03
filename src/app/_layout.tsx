import { useAuthStore } from '@/services/auth/auth.service';
import { Slot, useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  const isAuthChecked = useAuthStore((state) => state.isAuthChecked)
  const setIsAuthChecked = useAuthStore((state) => state.setIsAuthChecked)
  
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    setTimeout(() => {
      setIsAuthChecked(false);
    }, 1000);
  }, []);

  useEffect(() => {
    if (isAuthChecked === null) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!isAuthChecked && !inAuthGroup) {
      router.replace('/(auth)/login');
    } else if (isAuthChecked && inAuthGroup) {
      router.replace('/(drawer)');
    }
  }, [isAuthChecked, segments]);

  if (isAuthChecked === null) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Slot />
    </GestureHandlerRootView>
  );
}
