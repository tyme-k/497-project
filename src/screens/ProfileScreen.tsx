import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../../App';
import { colors } from '@/theme/colors';
import BottomNav from '@/components/BottomNav';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';

type ProfileScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Profile'>;

interface Props {
  navigation: ProfileScreenNavigationProp;
}

const friendsData = [
  { id: 1, name: 'Tevin Thomas', location: 'Ann Arbor, MI' },
  { id: 2, name: 'Alex Abraham', location: 'Ann Arbor, MI' },
  { id: 3, name: 'Tyme Kumthampinij', location: 'Ann Arbor, MI' },
];

const myEventsData = [
  {
    id: 1,
    name: 'Sports Pickup Game',
    location: 'Ann Arbor, MI',
    date: '12/31/2025',
    attendees: '5/6 Attendees',
  },
];

const historyData = [
  {
    id: 1,
    name: 'Pickle ball Match',
    date: '12/31/2024',
    status: 'Attended' as const,
  },
  {
    id: 2,
    name: 'Football Game',
    date: '12/28/2024',
    status: 'Absent' as const,
  },
  {
    id: 3,
    name: 'Pickup Basketball Game',
    date: '12/20/2024',
    status: 'Attended' as const,
  },
];

export default function ProfileScreen({ navigation }: Props) {
  const [activeTab, setActiveTab] = useState<'friends' | 'events' | 'history'>('friends');
  const [bottomTab, setBottomTab] = useState<'home' | 'add' | 'profile'>('profile');
  const { user, logout } = useAuth();
  const { getUserGames } = useData();

  const userGames = user ? getUserGames(user.email) : [];

  const handleBottomTabPress = (tab: 'home' | 'add' | 'profile') => {
    setBottomTab(tab);
    if (tab === 'home') {
      navigation.navigate('Home');
    } else if (tab === 'add') {
      navigation.navigate('CreateGame');
    }
  };

  const handleLogout = async () => {
    await logout();
    navigation.navigate('Login');
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'This will delete all games and user accounts. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear Data',
          style: 'destructive',
          onPress: async () => {
            try {
              const AsyncStorage = require('@react-native-async-storage/async-storage').default;
              await AsyncStorage.clear();
              Alert.alert('Success', 'All data cleared!', [
                {
                  text: 'OK',
                  onPress: () => navigation.navigate('Login'),
                },
              ]);
            } catch (error) {
              Alert.alert('Error', 'Failed to clear data');
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>Profile</Text>
            <View style={styles.headerButtons}>
              <TouchableOpacity style={styles.iconButton} onPress={handleClearData}>
                <Ionicons name="trash-outline" size={24} color="#EF4444" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconButton} onPress={handleLogout}>
                <Ionicons name="log-out-outline" size={24} color={colors.base.black} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Profile Info */}
          <View style={styles.profileInfo}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Ionicons name="person" size={60} color="#B8B8D8" />
              </View>
            </View>
            <Text style={styles.name}>{user?.name || 'User'}</Text>
            <Text style={styles.phone}>{user?.mobile || 'No phone'}</Text>
            {user?.location && <Text style={styles.location}>📍 {user.location}</Text>}
          </View>

          {/* Tabs */}
          <View style={styles.tabs}>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'friends' && styles.activeTab]}
              onPress={() => setActiveTab('friends')}
            >
              <Text style={[styles.tabText, activeTab === 'friends' && styles.activeTabText]}>
                Friends
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'events' && styles.activeTab]}
              onPress={() => setActiveTab('events')}
            >
              <Text style={[styles.tabText, activeTab === 'events' && styles.activeTabText]}>
                My Events
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'history' && styles.activeTab]}
              onPress={() => setActiveTab('history')}
            >
              <Text style={[styles.tabText, activeTab === 'history' && styles.activeTabText]}>
                History
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {activeTab === 'friends' && (
            <View style={styles.listContainer}>
              {friendsData.map((friend) => (
                <View key={friend.id} style={styles.friendItem}>
                  <View style={styles.friendInfo}>
                    <View style={styles.friendAvatar}>
                      <Ionicons name="person" size={24} color="#B8B8D8" />
                    </View>
                    <View style={styles.friendDetails}>
                      <Text style={styles.friendName}>{friend.name}</Text>
                      <Text style={styles.friendLocation}>{friend.location}</Text>
                    </View>
                  </View>
                  <TouchableOpacity style={styles.phoneButton}>
                    <Ionicons name="call" size={24} color={colors.primary.blue} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}

          {activeTab === 'events' && (
            <View style={styles.listContainer}>
              {userGames.length === 0 ? (
                <View style={styles.emptyState}>
                  <Ionicons name="calendar-outline" size={48} color={colors.border.gray} />
                  <Text style={styles.emptyText}>No events created yet</Text>
                </View>
              ) : (
                userGames.map((event) => {
                  const iconName = event.sport === 'Basketball' ? 'basketball' : 
                                  event.sport === 'Football' ? 'american-football' :
                                  event.sport === 'Soccer' ? 'football' : 'tennisball';
                  const isHost = user?.email === event.createdBy;
                  
                  return (
                    <TouchableOpacity 
                      key={event.id} 
                      style={styles.eventItem}
                      onPress={() => navigation.navigate('GameDetails', { gameId: event.id })}
                    >
                      <View style={styles.eventAvatar}>
                        <Ionicons name={iconName as any} size={24} color={colors.base.white} />
                      </View>
                      <View style={styles.eventDetails}>
                        <View style={styles.eventTitleRow}>
                          <Text style={styles.eventName} numberOfLines={1}>{event.title}</Text>
                          <View style={[
                            styles.roleBadge, 
                            isHost ? styles.hostBadge : styles.attendeeBadge
                          ]}>
                            <Text style={[
                              styles.roleText,
                              isHost ? styles.hostText : styles.attendeeText
                            ]}>
                              {isHost ? 'Host' : 'Attendee'}
                            </Text>
                          </View>
                        </View>
                        <Text style={styles.eventLocation} numberOfLines={1}>{event.location}</Text>
                      </View>
                      <View style={styles.eventMeta}>
                        <Text style={styles.eventDate}>{event.date}</Text>
                        <Text style={styles.eventAttendees}>
                          {event.attendees.length} {event.attendees.length === 1 ? 'Attendee' : 'Attendees'}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  );
                })
              )}
            </View>
          )}

          {activeTab === 'history' && (
            <View style={styles.listContainer}>
              {historyData.map((item) => (
                <View key={item.id} style={styles.historyItem}>
                  <View style={styles.historyInfo}>
                    <View style={styles.historyAvatar}>
                      <Ionicons name="basketball" size={24} color={colors.base.white} />
                    </View>
                    <View style={styles.historyDetails}>
                      <Text style={styles.historyName}>{item.name}</Text>
                      <Text style={styles.historyDate}>{item.date}</Text>
                    </View>
                  </View>
                  <View style={styles.historyStatus}>
                    <Text
                      style={[
                        styles.historyStatusText,
                        item.status === 'Absent' && styles.absentText,
                      ]}
                    >
                      {item.status}
                    </Text>
                    <Ionicons
                      name={item.status === 'Attended' ? 'checkmark' : 'close'}
                      size={20}
                      color={item.status === 'Attended' ? '#10B981' : '#EF4444'}
                    />
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNav activeTab={bottomTab} onTabPress={handleBottomTabPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.base.white,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.base.black,
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfo: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E8E8F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.base.black,
    marginBottom: 4,
  },
  phone: {
    fontSize: 14,
    color: colors.text.secondary,
  },
  location: {
    fontSize: 14,
    color: colors.text.secondary,
    marginTop: 4,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 14,
    color: colors.text.secondary,
    marginTop: 12,
  },
  tabs: {
    flexDirection: 'row',
    gap: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: colors.primary.blue,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.text.secondary,
  },
  activeTabText: {
    color: colors.base.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  listContainer: {
    gap: 16,
  },
  friendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: colors.base.white,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  friendInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  friendAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E8E8F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  friendDetails: {
    flex: 1,
  },
  friendName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.base.black,
    marginBottom: 2,
  },
  friendLocation: {
    fontSize: 14,
    color: colors.text.secondary,
  },
  phoneButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  eventItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: colors.base.white,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  eventAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary.blue,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  eventDetails: {
    flex: 1,
    marginRight: 12,
  },
  eventTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  eventName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.base.black,
    flex: 1,
  },
  roleBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    flexShrink: 0,
  },
  hostBadge: {
    backgroundColor: '#E8F0FE',
  },
  attendeeBadge: {
    backgroundColor: '#ECFDF5',
  },
  roleText: {
    fontSize: 10,
    fontWeight: '600',
  },
  hostText: {
    color: colors.primary.blue,
  },
  attendeeText: {
    color: '#10B981',
  },
  eventLocation: {
    fontSize: 14,
    color: colors.text.secondary,
  },
  eventMeta: {
    alignItems: 'flex-end',
    minWidth: 80,
    flexShrink: 0,
  },
  eventDate: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.base.black,
    marginBottom: 2,
  },
  eventAttendees: {
    fontSize: 12,
    color: colors.text.secondary,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: colors.base.white,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  historyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  historyAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary.blue,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  historyDetails: {
    flex: 1,
  },
  historyName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.base.black,
    marginBottom: 2,
  },
  historyDate: {
    fontSize: 14,
    color: colors.text.secondary,
  },
  historyStatus: {
    alignItems: 'flex-end',
  },
  historyStatusText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.base.black,
    marginBottom: 2,
  },
  absentText: {
    color: colors.base.black,
  },
});

