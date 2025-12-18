import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { RootStackParamList } from '../../../App';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui/Button';
import { GlassView } from '../../components/ui/GlassView';
import { colors, shadows } from '../../theme/colors';
import { globalStyles } from '../../theme/styles';

type OTPScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'OTP'>;
type OTPScreenRouteProp = RouteProp<RootStackParamList, 'OTP'>;

export default function OTPScreen() {
  const navigation = useNavigation<OTPScreenNavigationProp>();
  const route = useRoute<OTPScreenRouteProp>();
  const { phoneNumber } = route.params;
  const login = useAuthStore((state) => state.login);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleVerify = async () => {
    setLoading(true);
    // Simulate verification
    setTimeout(async () => {
      setLoading(false);
      await login(phoneNumber, 'dummy-password');
    }, 1000);
  };

  return (
    <View style={globalStyles.container}>
      <LinearGradient
        colors={[colors.background, '#FFEBB7', '#FFF']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.header}>
              <View style={styles.iconContainer}>
                <Text style={{ fontSize: 40 }}>🔒</Text>
              </View>
              <Text style={styles.title}>Verify Result</Text>
              <Text style={styles.subtitle}>
                We sent a 4-digit code to{'\n'}<Text style={{ fontWeight: '700' }}>{phoneNumber}</Text>
              </Text>
            </View>

            <GlassView intensity={60} style={styles.glassCard}>
              <View style={styles.otpContainer}>
                {otp.map((digit, index) => (
                  <View key={index} style={styles.otpBox}>
                    <Text style={styles.otpText}>{digit || '-'}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.timerContainer}>
                <Text style={styles.timerText}>Didn't receive code?</Text>
                <Text style={styles.resendText}>
                  Resend in <Text style={{ color: '#D97706' }}>00:{timer < 10 ? `0${timer}` : timer}</Text>
                </Text>
              </View>

              <Button
                title="Verify Coupon"
                onPress={handleVerify}
                loading={loading}
                style={styles.button}
              // Simulating "filled" OTP for demo purposes
              />
            </GlassView>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  iconContainer: {
    width: 80,
    height: 80,
    backgroundColor: colors.white,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    ...shadows.soft,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  glassCard: {
    padding: 32,
    borderRadius: 32,
    alignItems: 'center',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 32,
    gap: 16,
  },
  otpBox: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.soft,
  },
  otpText: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  timerText: {
    color: colors.textSecondary,
    marginBottom: 4,
  },
  resendText: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
  button: {
    width: '100%',
  },
});
