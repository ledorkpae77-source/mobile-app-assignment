import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function FlexboxLayoutScreen() {
  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      {/* HEADER – fixed */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Total Investment</Text>
        <Text style={styles.headerAmount}>$4,251.56</Text>
      </View>

      {/* BODY – takes remaining space and scrolls */}
      <View style={styles.body}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.mapCard}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
              }}
              style={StyleSheet.absoluteFill}
              resizeMode="cover"
            />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.55)']}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.mapOverlay}>
              <Text style={styles.mapTitle}>Your Impact Map</Text>
            </View>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Available Stocks</Text>
            <Pressable>
              <Text style={styles.seeAll}>See all ›</Text>
            </Pressable>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          >
            <StockCard
              image="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400"
              name="Millmando"
              returnText="15.8% returns in 3 months"
              risk="0.523"
            />
            <StockCard
              image="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=400"
              name="Millmando"
              returnText="7.5% returns in 9 months"
              risk="0.267"
            />
          </ScrollView>

          {Array.from({ length: 8 }).map((_, i) => (
            <View key={i} style={styles.dummyRow}>
              <Text style={styles.dummyText}>Scrollable content row {i + 1}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* FOOTER – fixed */}
      <View style={styles.footer}>
        <FooterTab icon="🏠" label="Home" active />
        <FooterTab icon="⚡" label="Energy" />
        <FooterTab icon="🌿" label="Invest" />
        <FooterTab icon="📰" label="Feed" />
      </View>
    </SafeAreaView>
  );
}

function StockCard({
  image,
  name,
  returnText,
  risk,
}: {
  image: string;
  name: string;
  returnText: string;
  risk: string;
}) {
  return (
    <View style={styles.stockCard}>
      <Image source={{ uri: image }} style={styles.stockImage} />
      <View style={styles.stockInfo}>
        <Text style={styles.stockName}>{name}</Text>
        <Text style={styles.stockReturn}>{returnText}</Text>
        <View style={styles.riskBadge}>
          <Text style={styles.riskText}>{risk}</Text>
        </View>
      </View>
    </View>
  );
}

function FooterTab({
  icon,
  label,
  active,
}: {
  icon: string;
  label: string;
  active?: boolean;
}) {
  return (
    <Pressable style={styles.footerTab}>
      <Text style={styles.footerIcon}>{icon}</Text>
      <Text style={[styles.footerLabel, active && styles.footerLabelActive]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#0B0F1A',
  },
  header: {
    flexGrow: 0,
    flexShrink: 0,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
    backgroundColor: '#0B0F1A',
  },
  headerTitle: { color: '#94A3B8', fontSize: 14 },
  headerAmount: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '700',
    marginTop: 2,
  },
  body: {
    flex: 1,
    minHeight: 0,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  footer: {
    flexGrow: 0,
    flexShrink: 0,
    flexDirection: 'row',
    height: 72,
    borderTopWidth: 1,
    borderTopColor: '#1E293B',
    backgroundColor: '#0B0F1A',
    paddingBottom: 8,
  },
  footerTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerIcon: { fontSize: 20 },
  footerLabel: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  footerLabelActive: { color: '#22C55E' },
  mapCard: {
    height: 160,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
  },
  mapOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
    padding: 16,
    pointerEvents: 'box-none',
  },
  mapTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: { color: '#F1F5F9', fontSize: 18, fontWeight: '700' },
  seeAll: { color: '#22C55E', fontSize: 14, fontWeight: '600' },
  horizontalList: { gap: 12, paddingBottom: 8 },
  stockCard: {
    width: width * 0.62,
    backgroundColor: '#151B2E',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  stockImage: { width: '100%', height: 110 },
  stockInfo: { padding: 12, gap: 4 },
  stockName: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  stockReturn: { color: '#94A3B8', fontSize: 13 },
  riskBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#0F172A',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    marginTop: 4,
  },
  riskText: { color: '#22C55E', fontSize: 12, fontWeight: '600' },
  dummyRow: {
    backgroundColor: '#151B2E',
    borderRadius: 12,
    padding: 16,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  dummyText: { color: '#94A3B8' },
});