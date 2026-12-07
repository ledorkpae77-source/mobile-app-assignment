import { Image, ScrollView, StyleSheet, Text, View, Pressable, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={[]}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        
        <View style={styles.totalCard}>
        
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800', // change this image if you want
          }}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
        />
        
        <View style={styles.totalOverlay} />

        <View style={styles.totalLeft}>
          <Text style={styles.totalLabel}>Total Investment</Text>
          <Text style={styles.totalAmount}>$4,251.56</Text>
        </View>

        <View style={styles.plantBadge}>
          <Text style={styles.plantEmoji}>🌱</Text>
          <Text style={styles.plantDollar}>$</Text>
        </View>
      </View>

        <View style={styles.mapCard}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800' }}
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

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Active Investments</Text>
          <Pressable>
            <Text style={styles.seeAll}>See all </Text>
          </Pressable>
        </View>

        <View style={styles.activeGrid}>
          <ActiveCard
            image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400"
          />
          <ActiveCard
            image="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400"
          />
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function StockCard({ image, name, returnText, risk }: any) {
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

function ActiveCard({ image, icon }: any) {
  return (
    <View style={styles.activeCard}>
      <Image source={{ uri: image }} style={styles.activeImage} />
      <View style={styles.activeIcon}>
        <Text style={{ fontSize: 18 }}>{icon}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#0B0F1A',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  totalCard: {
    backgroundColor: '#151B2E',
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  totalLeft: {
    gap: 4,
  },
  totalLabel: {
    color: '#94A3B8',
    fontSize: 14,
  },
  totalAmount: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '700',
  },
  plantBadge: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#0F172A',
    borderWidth: 2,
    borderColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  plantEmoji: {
    fontSize: 26,
  },
  plantDollar: {
    position: 'absolute',
    bottom: 6,
    right: 8,
    color: '#22C55E',
    fontWeight: '800',
    fontSize: 14,
  },
  mapCard: {
    height: 160,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
  },
  mapOverlay: {
    ...StyleSheet.absoluteFill,
    justifyContent: 'flex-end',
    padding: 16,
  },
  mapTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#F1F5F9',
    fontSize: 18,
    fontWeight: '700',
  },
  seeAll: {
    color: '#22C55E',
    fontSize: 14,
    fontWeight: '600',
  },
  horizontalList: {
    gap: 12,
    paddingBottom: 8,
  },
  stockCard: {
    width: width * 0.62,
    backgroundColor: '#151B2E',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  stockImage: {
    width: '100%',
    height: 110,
  },
  stockInfo: {
    padding: 12,
    gap: 4,
  },
  stockName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  stockReturn: {
    color: '#94A3B8',
    fontSize: 13,
  },
  riskBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#0F172A',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    marginTop: 4,
  },
  riskText: {
    color: '#22C55E',
    fontSize: 12,
    fontWeight: '600',
  },
  activeGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  activeCard: {
    flex: 1,
    height: 110,
    borderRadius: 16,
    overflow: 'hidden',
  },
  activeImage: {
    width: '100%',
    height: '100%',
  },
  activeIcon: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});