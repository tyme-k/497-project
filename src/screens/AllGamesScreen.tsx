import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../../App';
import { colors } from '@/theme/colors';
import BottomNav from '@/components/BottomNav';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';

type AllGamesScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'AllGames'>;

interface Props {
  navigation: AllGamesScreenNavigationProp;
}

const colorOptions = ['#FFCD6C', '#FF8A80', '#82E0AA', '#9B59B6', '#3498DB', '#E74C3C'];

export default function AllGamesScreen({ navigation }: Props) {
  const [friendMode, setFriendMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'add' | 'profile'>('home');
  const { user } = useAuth();
  const { getAllGames } = useData();
  
  const games = getAllGames();

  const handleTabPress = (tab: 'home' | 'add' | 'profile') => {
    setActiveTab(tab);
    if (tab === 'home') {
      navigation.navigate('Home');
    } else if (tab === 'add') {
      navigation.navigate('CreateGame');
    } else if (tab === 'profile') {
      navigation.navigate('Profile');
    }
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

        {/* Page Controls */}
        <View style={styles.pageControls}>
          <View style={styles.titleRow}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color={colors.base.black} />
            </TouchableOpacity>
            <Text style={styles.pageTitle}>All Games</Text>
          </View>
          <View style={styles.friendModeContainer}>
            <Switch
              value={friendMode}
              onValueChange={setFriendMode}
              trackColor={{ false: 'rgba(120, 120, 128, 0.16)', true: colors.primary.blue }}
              thumbColor={colors.base.white}
              ios_backgroundColor="rgba(120, 120, 128, 0.16)"
            />
            <Text style={styles.friendModeLabel}>Friend Mode</Text>
          </View>
        </View>
      </View>

      {/* Games List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {games.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="basketball-outline" size={64} color={colors.border.gray} />
            <Text style={styles.emptyText}>No games yet</Text>
            <Text style={styles.emptySubtext}>Create your first game!</Text>
          </View>
        ) : (
          games.map((game, index) => {
            const bgColor = colorOptions[index % colorOptions.length];
            const iconName = game.sport === 'Basketball' ? 'basketball' : 
                            game.sport === 'Football' ? 'american-football' :
                            game.sport === 'Soccer' ? 'football' : 'tennisball';
            
            return (
              <TouchableOpacity
                key={game.id}
                style={styles.gameCard}
                activeOpacity={0.7}
                onPress={() => navigation.navigate('GameDetails', { gameId: game.id })}
              >
                <View style={[styles.gameImage, { backgroundColor: bgColor }]}>
                  <Ionicons
                    name={iconName as any}
                    size={50}
                    color={colors.base.white}
                  />
                </View>
                <View style={styles.gameInfo}>
                  <Text style={styles.gameDateTime}>
                    {game.date} • {game.time}
                  </Text>
                  <Text style={styles.gameTitle} numberOfLines={2}>
                    {game.title}
                  </Text>
                  <View style={styles.locationRow}>
                    <Ionicons name="location" size={14} color={colors.border.gray} />
                    <Text style={styles.locationText}>{game.location}</Text>
                  </View>
                  <Text style={styles.sportText}>{game.sport}</Text>
                  <Text style={styles.attendeesText}>
                    {game.attendees.length} {game.attendees.length === 1 ? 'Attendee' : 'Attendees'}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })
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
  pageControls: {
    position: 'absolute',
    bottom: 24,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 2,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.base.black,
  },
  friendModeContainer: {
    alignItems: 'center',
    gap: 4,
  },
  friendModeLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.base.black,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 12,
    paddingTop: 32,
    paddingBottom: 120,
    gap: 16,
  },
  gameCard: {
    backgroundColor: colors.base.white,
    borderRadius: 16,
    padding: 8,
    flexDirection: 'row',
    gap: 8,
    shadowColor: 'rgba(87, 92, 138, 0.06)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 35,
    elevation: 3,
  },
  gameImage: {
    width: 92,
    height: 134,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gameInfo: {
    flex: 1,
    paddingVertical: 4,
    paddingRight: 8,
  },
  gameDateTime: {
    fontSize: 13,
    color: colors.text.link,
    marginBottom: 4,
  },
  gameTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.text.primary,
    marginBottom: 12,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  locationText: {
    fontSize: 13,
    color: colors.text.secondary,
  },
  sportText: {
    fontSize: 13,
    color: colors.text.secondary,
    marginBottom: 8,
  },
  attendeesText: {
    fontSize: 10,
    color: colors.text.secondary,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 80,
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
});

