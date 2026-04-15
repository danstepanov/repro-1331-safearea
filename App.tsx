/**
 * Repro for nativewind/nativewind#1331
 * Safe area classes not applied on web
 *
 * Run with: npx expo start --web
 *
 * Expected: p-safe, mt-safe, etc. apply safe area insets on web
 * Actual: Safe area classes have no effect on web platform
 */
import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';

import './global.css';

export default function App() {
  return (
    <View className="flex-1 bg-blue-500">
      {/* p-safe should add safe area padding */}
      <View className="flex-1 p-safe bg-white">
        <Text className="text-xl font-bold text-gray-900 mb-4">
          Safe Area Repro (#1331)
        </Text>

        <Text className="text-gray-600 mb-4">
          The white area should respect safe area insets (notch, status bar, home indicator).
          On web, p-safe should translate to CSS env(safe-area-inset-*) values.
        </Text>

        <View className="mt-safe bg-green-100 p-4 rounded-xl">
          <Text className="text-green-900">mt-safe applied</Text>
        </View>

        <View className="mb-safe bg-yellow-100 p-4 rounded-xl mt-4">
          <Text className="text-yellow-900">mb-safe applied</Text>
        </View>

        <View className="pt-safe bg-red-100 p-4 rounded-xl mt-4">
          <Text className="text-red-900">pt-safe applied</Text>
        </View>

        <View className="pb-safe bg-purple-100 p-4 rounded-xl mt-4">
          <Text className="text-purple-900">pb-safe applied</Text>
        </View>
      </View>

      <StatusBar style="light" />
    </View>
  );
}
