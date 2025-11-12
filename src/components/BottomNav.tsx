import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme/colors';

interface BottomNavProps {
  activeTab: 'home' | 'add' | 'profile';
  onTabPress: (tab: 'home' | 'add' | 'profile') => void;
}

export default function BottomNav({ activeTab, onTabPress }: BottomNavProps) {
  return (
    <View style={styles.container}>
      <View style={styles.navContent}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'home' && styles.activeTab]}
          onPress={() => onTabPress('home')}
          activeOpacity={0.7}
        >
          <Ionicons
            name="home"
            size={20}
            color={activeTab === 'home' ? colors.primary.blueAlt : colors.base.black}
          />
          {activeTab === 'home' && <Text style={styles.activeTabText}>Home</Text>}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tab}
          onPress={() => onTabPress('add')}
          activeOpacity={0.7}
        >
          <Ionicons name="add" size={28} color={colors.base.black} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tab}
          onPress={() => onTabPress('profile')}
          activeOpacity={0.7}
        >
          <Ionicons
            name="person"
            size={20}
            color={activeTab === 'profile' ? colors.primary.blueAlt : colors.base.black}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 85,
    backgroundColor: colors.base.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#CCCCCC',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  navContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 40,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 18,
    gap: 8,
  },
  activeTab: {
    backgroundColor: 'rgba(77, 138, 240, 0.28)',
  },
  activeTabText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.primary.blueAlt,
  },
});

