import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Bell, Scan, Ticket, Clock, CheckCircle, ArrowRight } from 'lucide-react-native';
import { RootStackParamList } from '../../../App';
import { GlassView } from '../../components/ui/GlassView';
import { Button } from '../../components/ui/Button';
import { colors, shadows } from '../../theme/colors';
import { globalStyles } from '../../theme/styles';

type DashboardNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Dashboard'>;

export default function DashboardScreen() {
  const navigation = useNavigation<DashboardNavigationProp>();

  const activeDeal = {
    title: '50% Off Lunch',
    validUntil: 'Valid until 2:00 PM',
    status: 'Valid Now'
  };

  const walletStats = [
    { label: 'Total', value: '12', icon: 'ticket' },
    { label: 'Used', value: '8', icon: 'check-circle' },
    { label: 'Left', value: '4', icon: 'piggy-bank' },
  ];

  return (
    <View style={globalStyles.container}>
      <LinearGradient
        colors={[colors.background, '#FFEBB7', '#FFF']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.profileSection} onPress={() => navigation.navigate('Profile')}>
            <View style={styles.avatarBorder}>
              <View style={styles.avatar} />
              {/* Replace with actual image: <Image source={{ uri: '...' }} style={styles.avatar} /> */}
              <View style={styles.onlineStatus} />
            </View>
            <View>
              <Text style={styles.welcomeText}>Welcome back,</Text>
              <Text style={styles.userName}>Alex Morgan</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.notificationButton}>
            <Bell size={24} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

          {/* Active Deal Section */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Active Deal</Text>
            <View style={styles.expiresBadge}>
              <Text style={styles.expiresText}>Expires in 2h</Text>
            </View>
          </View>

          <GlassView intensity={40} style={styles.activeDealCard} onPress={() => console.log('Active Deal Pressed')}>
            <View style={styles.dealStatusContainer}>
              <View style={styles.statusBadge}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>{activeDeal.status}</Text>
              </View>
            </View>

            <View style={styles.dealContent}>
              <View style={{ flex: 1 }}>
                <Text style={styles.dealTitle}>{activeDeal.title}</Text>
                <View style={globalStyles.row}>
                  <Clock size={14} color={colors.textSecondary} />
                  <Text style={styles.validUntil}>{activeDeal.validUntil}</Text>
                </View>
              </View>
              <View style={styles.dealIconCircle}>
                {/* Placeholder for colorful icon */}
                <Ticket size={24} color="#FFF" />
              </View>
            </View>

            <View style={styles.progressBarBg}>
              <View style={styles.progressBarFill} />
            </View>

            <TouchableOpacity style={styles.viewDetailsButton} onPress={() => console.log('View Details')}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                {/* Avatars placeholder */}
                <View style={[styles.miniAvatar, { backgroundColor: '#FFD700', zIndex: 3 }]} />
                <View style={[styles.miniAvatar, { backgroundColor: '#FFA500', marginLeft: -10, zIndex: 2 }]} />
                <View style={[styles.miniAvatar, { backgroundColor: '#87CEEB', marginLeft: -10, zIndex: 1, alignItems: 'center', justifyContent: 'center' }]}>
                  <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#FFF' }}>+12</Text>
                </View>
              </View>
              <View style={globalStyles.row}>
                <Text style={styles.viewDetailsText}>View Details </Text>
                <ArrowRight size={16} color={colors.textPrimary} />
              </View>
            </TouchableOpacity>

          </GlassView>

          {/* Wallet Section */}
          <Text style={[styles.sectionTitle, { marginTop: 32, marginBottom: 16 }]}>Your Wallet</Text>
          <View style={styles.walletContainer}>
            {/* Stat Card 1 */}
            <GlassView style={styles.statCard} intensity={80} onPress={() => console.log('Total Coupons')}>
              <View style={[styles.iconBox, { backgroundColor: '#E0E7FF' }]}>
                <Ticket size={20} color="#4F46E5" />
              </View>
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>Total</Text>
            </GlassView>

            {/* Stat Card 2 */}
            <GlassView style={styles.statCard} intensity={80} onPress={() => console.log('Used Coupons')}>
              <View style={[styles.iconBox, { backgroundColor: '#ECFDF5' }]}>
                <CheckCircle size={20} color="#059669" />
              </View>
              <Text style={styles.statValue}>8</Text>
              <Text style={styles.statLabel}>Used</Text>
            </GlassView>

            {/* Stat Card 3 (Yellow) */}
            <GlassView style={[styles.statCard, { backgroundColor: colors.primary }]} intensity={80} onPress={() => console.log('Left Coupons')}>
              <View style={[styles.iconBox, { backgroundColor: 'rgba(0,0,0,0.1)' }]}>
                {/* Piggy Bank Icon */}
                <Text style={{ fontSize: 18 }}>🐷</Text>
              </View>
              <Text style={styles.statValue}>4</Text>
              <Text style={styles.statLabel}>Left</Text>
            </GlassView>
          </View>

        </ScrollView>

        {/* Floating Scan Button */}
        <View style={styles.scanButtonContainer}>
          <Button
            title="Scan to Book Plate"
            icon={<Scan size={20} color={colors.textPrimary} />}
            onPress={() => navigation.navigate('Scanner')}
            style={styles.scanButton}
          />
        </View>

      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarBorder: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 2,
    borderColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    position: 'relative',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E5E7EB', // Placeholder color
  },
  onlineStatus: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#FFF',
    position: 'absolute',
    bottom: 2,
    right: 0,
  },
  userName: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  welcomeText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  notificationButton: {
    width: 48,
    height: 48,
    backgroundColor: colors.white,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.soft,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  expiresBadge: {
    backgroundColor: '#E5E7EB',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  expiresText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#D97706',
  },
  activeDealCard: {
    padding: 20,
    borderRadius: 32,
    backgroundColor: '#FFFFFF', // Fallback
  },
  dealStatusContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
    marginRight: 6,
  },
  statusText: {
    color: '#065F46',
    fontWeight: '700',
    fontSize: 12,
  },
  dealContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  dealTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.textPrimary,
    lineHeight: 32,
    marginBottom: 8,
    width: '70%',
  },
  validUntil: {
    color: colors.textSecondary,
    fontSize: 14,
    marginLeft: 6,
    fontWeight: '500',
  },
  dealIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#2DD4BF', // Teal
    justifyContent: 'center',
    alignItems: 'center',
    // Add decorative elements within if possible
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#F3F4F6',
    borderRadius: 3,
    marginBottom: 24,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    width: '60%',
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  viewDetailsButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  miniAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#FFF',
  },
  viewDetailsText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  walletContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  statCard: {
    flex: 1,
    borderRadius: 24,
    alignItems: 'center',
    // ...shadows.soft, // Handled by GlassView
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  scanButtonContainer: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    right: 24,
  },
  scanButton: {
    width: '100%',
    shadowColor: '#FCEE09',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
  }
});
