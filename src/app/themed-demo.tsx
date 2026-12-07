import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedTotalCard } from '../components/ThemedTotalCard';
import { ThemedSectionHeader } from '../components/ThemedSectionHeader';
import { ThemedStockCard } from '../components/ThemedStockCard';

export default function ThemedDemoScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedTotalCard amount="$4,251.56" />

        <ThemedSectionHeader title="Available Stocks" />

        <View style={styles.row}>
          <ThemedStockCard
            image="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400"
            name="Millmando"
            returnText="15.8% returns in 3 months"
            risk="0.523"
          />
          <ThemedStockCard
            image="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=400"
            name="Millmando"
            returnText="7.5% returns in 9 months"
            risk="0.267"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0B0F1A' },
  content: { padding: 16 },
  row: { flexDirection: 'row', gap: 12 },
});