import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  Pressable,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const DATA = Array.from({ length: 1000 }, (_, i) => ({
  id: String(i),
  title: `Item #${i + 1}`,
  subtitle: `This is a demo row for performance testing • index ${i}`,
}));

function Row({ item }: { item: (typeof DATA)[0] }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowTitle}>{item.title}</Text>
      <Text style={styles.rowSubtitle}>{item.subtitle}</Text>
    </View>
  );
}

export default function ListPerformanceScreen() {
  const [mode, setMode] = useState<'scroll' | 'flat'>('flat');

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>List Performance</Text>
        <Text style={styles.headerHint}>
          Enable Performance Monitor (Dev Menu → Show Perf Monitor){'\n'}
          or turn on your device frame-rate overlay and scroll both lists.
        </Text>

        <View style={styles.toggleRow}>
          <Pressable
            style={[styles.toggleBtn, mode === 'scroll' && styles.toggleActive]}
            onPress={() => setMode('scroll')}
          >
            <Text style={styles.toggleText}>ScrollView (1000)</Text>
          </Pressable>
          <Pressable
            style={[styles.toggleBtn, mode === 'flat' && styles.toggleActive]}
            onPress={() => setMode('flat')}
          >
            <Text style={styles.toggleText}>FlatList (1000)</Text>
          </Pressable>
        </View>
      </View>

      {mode === 'scroll' ? (
        <ScrollView contentContainerStyle={styles.listContent}>
          {DATA.map((item) => (
            <Row key={item.id} item={item} />
          ))}
        </ScrollView>
      ) : (
        <FlatList
          data={DATA}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <Row item={item} />}
          contentContainerStyle={styles.listContent}
          initialNumToRender={12}
          maxToRenderPerBatch={16}
          windowSize={7}
          removeClippedSubviews={Platform.OS === 'android'}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0B0F1A' },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  headerTitle: {
    color: '#F1F5F9',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 6,
  },
  headerHint: {
    color: '#94A3B8',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 12,
  },
  toggleRow: { flexDirection: 'row', gap: 10 },
  toggleBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#151B2E',
    borderWidth: 1,
    borderColor: '#1E293B',
    alignItems: 'center',
  },
  toggleActive: {
    backgroundColor: '#14532D',
    borderColor: '#22C55E',
  },
  toggleText: { color: '#F1F5F9', fontWeight: '600', fontSize: 14 },
  listContent: { padding: 16, paddingBottom: 40 },
  row: {
    backgroundColor: '#151B2E',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  rowTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  rowSubtitle: { color: '#94A3B8', fontSize: 13, marginTop: 4 },
});