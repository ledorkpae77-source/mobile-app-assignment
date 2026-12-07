import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

// Q2 – Stock management tabs. Lives at /stock and is pushed by the root Stack.
export default function StockTabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#22C55E',
        tabBarInactiveTintColor: '#64748B',
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#0B0F1A',
          borderTopWidth: 0,
          height: 85,
          paddingBottom: 20,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="overview"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color as string | undefined} />
          ),
        }}
      />

      <Tabs.Screen
        name="energy"
        options={{
          title: 'Energy',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="flash" size={size} color={color as string | undefined} />
          ),
        }}
      />

      <Tabs.Screen
        name="invest"
        options={{
          title: 'Invest',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="leaf" size={size} color={color as string | undefined} />
          ),
        }}
      />

      <Tabs.Screen
        name="feed"
        options={{
          title: 'Feed',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="newspaper" size={size} color={color as string | undefined} />
          ),
        }}
      />
    </Tabs>
  );
}
