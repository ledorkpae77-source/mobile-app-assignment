import React from 'react';
import { View, Text, StyleSheet, Platform, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PlatformCardScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <Text style={styles.title}>Platform Shadow Card</Text>
      <Text style={styles.subtitle}>
        Run on iOS Simulator and Android Emulator to verify the difference.
      </Text>

      <View style={styles.card}>
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600',
          }}
          style={styles.cardImage}
        />
        <View style={styles.cardBody}>
          <Text style={styles.cardTitle}>Millmando Solar</Text>
          <Text style={styles.cardMeta}>15.8% returns · Risk 0.523</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#0B0F1A',
    padding: 20,
  },
  title: {
    color: '#F1F5F9',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 6,
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 13,
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#151B2E',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#1E293B',

    // iOS uses shadow*, Android uses elevation
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.35,
        shadowRadius: 16,
      },
      android: {
        elevation: 12,
      },
      default: {},
    }),
  },
  cardImage: {
    width: '100%',
    height: 160,
  },
  cardBody: {
    padding: 16,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  cardMeta: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 4,
  },
});