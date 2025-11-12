import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../../App';
import { colors } from '@/theme/colors';
import BottomNav from '@/components/BottomNav';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

const sportCategories = [
  {
    name: 'Basketball',
    icon: 'basketball' as const,
    color: '#FF8A65',
  },
  {
    name: 'Football',
    icon: 'american-football' as const,
    color: '#BA68C8',
  },
  {
    name: 'Soccer',
    icon: 'football' as const,
    color: '#4DD0E1',
  },
  {
    name: 'Spikeball',
    icon: 'tennisball' as const,
    color: '#FFD54F',
  },
  {
    name: 'Volleyball',
    icon: 'tennisball' as const,
    color: '#81C784',
  },
  {
    name: 'Pickleball',
    icon: 'tennisball' as const,
    color: '#F06292',
  },
];

export default function HomeScreen({ navigation }: Props) {
  const [activeTab, setActiveTab] = useState<'home' | 'add' | 'profile'>('home');
  const { user } = useAuth();
  const { getAllGames, getGamesBySport } = useData();
  
  const allGames = getAllGames();
  
  // Count games per sport
  const getGameCount = (sport: string) => {
    return getGamesBySport(sport).length;
  };

  const handleTabPress = (tab: 'home' | 'add' | 'profile') => {
    setActiveTab(tab);
    if (tab === 'add') {
      navigation.navigate('CreateGame');
    } else if (tab === 'profile') {
      navigation.navigate('Profile');
    }
  };

  const handleSportPress = (sport: string) => {
    navigation.navigate('SportGames', { sport });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerBackground} />
        <View style={styles.headerContent}>
          <Text style={styles.greeting}>Hello,</Text>
            <Text style={styles.name}>{user?.name || 'User'}</Text>
            <Text style={styles.location}>📍 {user?.location || 'Ann Arbor, MI'}</Text>
        </View>
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming Games</Text>
            <TouchableOpacity onPress={() => navigation.navigate('AllGames')}>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>

          {/* Games Grid */}
          {allGames.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="basketball-outline" size={64} color={colors.border.gray} />
              <Text style={styles.emptyText}>No games yet</Text>
              <Text style={styles.emptySubtext}>Create your first game!</Text>
            </View>
          ) : (
            <View style={styles.grid}>
              {sportCategories.map((sport) => {
                const gameCount = getGameCount(sport.name);
                return (
                  <TouchableOpacity
                    key={sport.name}
                    style={styles.card}
                    activeOpacity={0.7}
                    onPress={() => handleSportPress(sport.name)}
                  >
                    <View style={[styles.iconContainer, { backgroundColor: sport.color }]}>
                      <Ionicons name={sport.icon} size={60} color={colors.base.white} />
                    </View>
                    <Text style={styles.sportName}>{sport.name}</Text>
                    <Text style={styles.gamesCount}>{gameCount} {gameCount === 1 ? 'Game' : 'Games'}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabPress={handleTabPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.screen,
  },
  header: {
    height: 220,
    position: 'relative',
  },
  headerBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 220,
    backgroundColor: colors.primary.blue,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerContent: {
    paddingHorizontal: 28,
    paddingTop: 60,
    position: 'relative',
    zIndex: 1,
  },
  greeting: {
    fontSize: 25,
    fontWeight: 'bold',
    color: colors.base.white,
    lineHeight: 32,
  },
  name: {
    fontSize: 20,
    color: colors.base.white,
    lineHeight: 26,
    marginTop: 2,
  },
  location: {
    fontSize: 13,
    color: colors.base.white,
    lineHeight: 17,
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 28,
    paddingTop: 16,
    paddingBottom: 120,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.base.black,
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.primary.blueAlt,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    justifyContent: 'space-between',
  },
  card: {
    width: '47%',
    backgroundColor: colors.base.white,
    borderRadius: 15,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  iconContainer: {
    width: 101,
    height: 101,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    borderRadius: 15,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.base.black,
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: colors.text.secondary,
    marginTop: 8,
  },
  sportName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.base.black,
    marginBottom: 4,
  },
  gamesCount: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.text.tertiary,
  },
});

