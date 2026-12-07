import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

export default function EnergyScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=900',
        }}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      />

      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.75)']}
        style={StyleSheet.absoluteFill}
      />

      <SafeAreaView style={styles.topSafe}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>BFTL</Text>
        </View>
      </SafeAreaView>

      <View style={styles.headlineContainer}>
        <Text style={styles.headline}>
          Creating{'\n'}energy{'\n'}hurricanes in{'\n'}the{'\n'}environment.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  topSafe: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  badgeText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
    letterSpacing: 1,
  },
  headlineContainer: {
    position: 'absolute',
    bottom: 140,
    left: 24,
    right: 24,
  },
  headline: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '800',
    lineHeight: 42,
    letterSpacing: -0.5,
  },
});