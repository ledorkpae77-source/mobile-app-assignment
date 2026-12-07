import { Stack } from 'expo-router';
import { theme } from '../theme';

// Root layout: a Stack. The home screen (index) lists every assignment and
// each button pushes one of the screens registered below.
export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.background },
        headerTintColor: theme.colors.textPrimary,
        headerTitleStyle: { fontWeight: '700' },
        headerShadowVisible: false,
        headerBackButtonDisplayMode: 'minimal',
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    >
      {/* Home – no header, it has its own big title */}
      <Stack.Screen name="index" options={{ headerShown: false }} />

      {/* Q1 – ScrollView vs FlatList */}
      <Stack.Screen name="list-perf" options={{ title: 'Q1 · List Performance' }} />

      {/* Q2 – Stock management tabs (folder: app/stock, has its own Tabs layout) */}
      <Stack.Screen name="stock" options={{ title: 'Q2 · Stock Management' }} />

      {/* Q3 – iOS vs Android shadow / elevation */}
      <Stack.Screen name="platform-card" options={{ title: 'Q3 · Platform Styling' }} />

      {/* Q4 – Design tokens (theme.ts) */}
      <Stack.Screen name="themed-demo" options={{ title: 'Q4 · Design Tokens' }} />

      {/* Earlier Flexbox header/body/footer attempt for Q2 */}
      <Stack.Screen name="flexbox-layout" options={{ title: 'Flexbox Layout' }} />
    </Stack>
  );
}
