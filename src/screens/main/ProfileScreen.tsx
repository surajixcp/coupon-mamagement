import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, MoreHorizontal, User, CreditCard, Bell, ChevronRight, LogOut, Ticket, PiggyBank, History } from 'lucide-react-native';
import { RootStackParamList } from '../../../App';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui/Button';
import { GlassView } from '../../components/ui/GlassView';
import { colors, shadows } from '../../theme/colors';
import { globalStyles } from '../../theme/styles';

type ProfileNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Profile'>;

export default function ProfileScreen() {
    const navigation = useNavigation<ProfileNavigationProp>();
    const { logout } = useAuthStore();

    const menuItems = [
        { icon: <User size={20} color={colors.textPrimary} />, label: 'Account Details' },
        { icon: <CreditCard size={20} color={colors.textPrimary} />, label: 'Payment Methods' },
        { icon: <Bell size={20} color={colors.textPrimary} />, label: 'Notification Preferences' },
    ];

    const stats = [
        { icon: 'ticket', value: '5', label: 'ACTIVE COUPONS', color: '#FCD34D' }, // Yellow-300
        { icon: 'piggy-bank', value: '$124', label: 'TOTAL SAVED', color: '#6EE7B7' }, // Emerald-300
        { icon: 'history', value: '12', label: 'PAST DEALS', color: '#93C5FD' }, // Blue-300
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
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
                        <ArrowLeft size={24} color={colors.textPrimary} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Profile</Text>
                    <TouchableOpacity style={styles.iconButton}>
                        <MoreHorizontal size={24} color={colors.textPrimary} />
                    </TouchableOpacity>
                </View>

                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                    <View style={styles.profileHeader}>
                        <View style={styles.avatarContainer}>
                            <View style={styles.avatarGlow} />
                            <View style={styles.avatar} />
                            {/* Replace with <Image> */}
                            <View style={styles.verifiedBadge}>
                                {/* Icon */}
                                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#FFF' }} />
                            </View>
                        </View>
                        <Text style={styles.name}>Sarah Jenkins</Text>
                        <Text style={styles.phone}>+1 (555) 019-2834</Text>

                        <TouchableOpacity style={styles.editProfileButton}>
                            {/* Pencil Icon */}
                            <Text style={styles.editProfileText}>Edit Profile</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Stats Row */}
                    <View style={styles.statsContainer}>
                        {stats.map((stat, index) => (
                            <GlassView key={index} style={styles.statCard} intensity={80} onPress={() => { }}>
                                <View style={[styles.statIconCircle, { backgroundColor: stat.color + '40' }]}>
                                    {/* Simulating opacity with hex + 40 */}
                                    {stat.icon === 'ticket' && <Ticket size={16} color={colors.textPrimary} />}
                                    {stat.icon === 'piggy-bank' && <PiggyBank size={16} color={colors.textPrimary} />}
                                    {stat.icon === 'history' && <History size={16} color={colors.textPrimary} />}
                                </View>
                                <Text style={styles.statValue}>{stat.value}</Text>
                                <Text style={styles.statLabel}>{stat.label}</Text>
                            </GlassView>
                        ))}
                    </View>

                    <Text style={styles.sectionHeader}>SETTINGS</Text>

                    <View style={styles.menuContainer}>
                        {menuItems.map((item, index) => (
                            <TouchableOpacity key={index} style={styles.menuItem}>
                                <View style={[styles.menuIconBox, { backgroundColor: colors.white }]}>
                                    {item.icon}
                                </View>
                                <Text style={styles.menuLabel}>{item.label}</Text>
                                <ChevronRight size={20} color={colors.textSecondary} />
                            </TouchableOpacity>
                        ))}
                    </View>

                    <Button
                        title="Log Out"
                        onPress={logout}
                        icon={<LogOut size={20} color={colors.textPrimary} />}
                        style={styles.logoutButton}
                    />
                </ScrollView>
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
        paddingVertical: 16,
    },
    iconButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        ...shadows.soft,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.textPrimary,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    profileHeader: {
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 32,
    },
    avatarContainer: {
        width: 120,
        height: 120,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatarGlow: {
        position: 'absolute',
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: colors.primary,
        opacity: 0.5,
        ...shadows.glow,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#D1D5DB', // Placeholder gray
        borderWidth: 4,
        borderColor: colors.white,
    },
    verifiedBadge: {
        position: 'absolute',
        bottom: 10,
        right: 10,
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: colors.white,
    },
    name: {
        fontSize: 24,
        fontWeight: '800',
        color: colors.textPrimary,
        marginBottom: 4,
    },
    phone: {
        fontSize: 14,
        color: colors.textSecondary,
        marginBottom: 16,
    },
    editProfileButton: {
        backgroundColor: colors.white,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        ...shadows.soft,
    },
    editProfileText: {
        fontSize: 14,
        fontWeight: '700',
        color: colors.textPrimary,
    },
    statsContainer: {
        flexDirection: 'row',
        paddingHorizontal: 24,
        gap: 12,
        marginBottom: 32,
    },
    statCard: {
        flex: 1,
        borderRadius: 20,
        // padding: 16, // handled by GlassView content
        // ...shadows.soft, // handled by GlassView
    },
    statIconCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    statValue: {
        fontSize: 20,
        fontWeight: '800',
        color: colors.textPrimary,
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 10,
        fontWeight: '700',
        color: colors.textSecondary,
        textTransform: 'uppercase',
    },
    sectionHeader: {
        fontSize: 14,
        fontWeight: '700',
        color: colors.textSecondary,
        marginLeft: 24,
        marginBottom: 16,
    },
    menuContainer: {
        paddingHorizontal: 24,
        marginBottom: 32,
        gap: 16,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F9FAFB', // Slightly darker than white for visibility
        padding: 16,
        borderRadius: 24,
    },
    menuIconBox: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    menuLabel: {
        flex: 1,
        fontSize: 16,
        fontWeight: '600',
        color: colors.textPrimary,
    },
    logoutButton: {
        marginHorizontal: 24,
    },
});