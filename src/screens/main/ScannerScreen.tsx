import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { CameraView, Camera } from 'expo-camera';
import { useNavigation } from '@react-navigation/native';
import { X, Flashlight, Image as ImageIcon, QrCode } from 'lucide-react-native';
import { GlassView } from '../../components/ui/GlassView';
import { Button } from '../../components/ui/Button';
import { colors, shadows } from '../../theme/colors';
import { globalStyles } from '../../theme/styles';

const { width, height } = Dimensions.get('window');

export default function ScannerScreen() {
    const navigation = useNavigation();
    const [hasPermission, setHasPermission] = useState<boolean | null>(null);
    const [scanned, setScanned] = useState(false);
    const [torch, setTorch] = useState(false);

    useEffect(() => {
        const getCameraPermissions = async () => {
            const { status } = await Camera.requestCameraPermissionsAsync();
            setHasPermission(status === 'granted');
        };

        getCameraPermissions();
    }, []);

    const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
        setScanned(true);
        // Logic to handle scanned data will go here
        // For demo, we show a success modal (simulated by state)
    };

    if (hasPermission === null) {
        return <View style={globalStyles.center}><Text>Requesting for camera permission</Text></View>;
    }
    if (hasPermission === false) {
        return <View style={globalStyles.center}><Text>No access to camera</Text></View>;
    }

    return (
        <View style={styles.container}>
            <CameraView
                style={StyleSheet.absoluteFill}
                onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
                enableTorch={torch}
                barCodeScannerSettings={{
                    barCodeTypes: ["qr", "ean13"],
                }}
            >
                <View style={styles.overlay}>
                    {/* Top Controls */}
                    <View style={styles.topControls}>
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
                            <X size={24} color={colors.white} />
                        </TouchableOpacity>
                        <Text style={styles.scanText}>Scan QR Code</Text>
                        <TouchableOpacity onPress={() => setTorch(!torch)} style={[styles.iconButton, torch && styles.activeButton]}>
                            <Flashlight size={24} color={torch ? colors.primary : colors.white} />
                        </TouchableOpacity>
                    </View>

                    {/* Scan Frame */}
                    <View style={styles.scanArea}>
                        <View style={[styles.corner, styles.topLeft]} />
                        <View style={[styles.corner, styles.topRight]} />
                        <View style={[styles.corner, styles.bottomLeft]} />
                        <View style={[styles.corner, styles.bottomRight]} />

                        <View style={styles.scanLine} />
                    </View>

                    {/* Bottom Bar */}
                    <View style={styles.bottomBar}>
                        <Text style={styles.instructionText}>Align code within frame to scan</Text>

                        {/* Optional: Gallery button placeholder */}
                        {/*
              <TouchableOpacity style={styles.galleryButton}>
                  <ImageIcon size={24} color="#FFF" />
              </TouchableOpacity>
              */}
                    </View>
                </View>

                {/* Success Modal (Simulated) */}
                {scanned && (
                    <View style={styles.modalOverlay}>
                        <GlassView intensity={80} style={styles.modalContent}>
                            <View style={styles.successIcon}>
                                <QrCode size={40} color={colors.primary} />
                            </View>
                            <Text style={styles.successTitle}>Coupon Found!</Text>
                            <Text style={styles.successText}>50% Off Lunch at Burger King</Text>
                            <Button
                                title="Redeem Now"
                                onPress={() => {
                                    setScanned(false);
                                    navigation.goBack();
                                }}
                                style={styles.redeemButton}
                            />
                            <Button
                                title="Scan Again"
                                variant="outline"
                                onPress={() => setScanned(false)}
                                style={{ marginTop: 12, borderWidth: 0 }}
                            />
                        </GlassView>
                    </View>
                )}
            </CameraView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'space-between',
        paddingVertical: 60,
    },
    topControls: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    scanText: {
        color: colors.white,
        fontSize: 18,
        fontWeight: '600',
    },
    iconButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    activeButton: {
        backgroundColor: colors.white,
    },
    scanArea: {
        width: width * 0.7,
        height: width * 0.7,
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
    },
    corner: {
        position: 'absolute',
        width: 40,
        height: 40,
        borderColor: colors.primary,
        borderWidth: 4,
    },
    topLeft: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0, borderTopLeftRadius: 20 },
    topRight: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0, borderTopRightRadius: 20 },
    bottomLeft: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0, borderBottomLeftRadius: 20 },
    bottomRight: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0, borderBottomRightRadius: 20 },

    scanLine: {
        width: '90%',
        height: 2,
        backgroundColor: colors.primary,
        shadowColor: colors.primary,
        shadowOpacity: 1,
        shadowRadius: 10,
        // Animation would be added here normally
    },
    bottomBar: {
        alignItems: 'center',
    },
    instructionText: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 16,
        marginBottom: 20,
    },
    modalOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    modalContent: {
        width: '100%',
        padding: 32,
        borderRadius: 32,
        alignItems: 'center',
    },
    successIcon: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
        ...shadows.glow,
    },
    successTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: colors.textPrimary,
        marginBottom: 8,
    },
    successText: {
        fontSize: 16,
        color: colors.textSecondary,
        marginBottom: 32,
        textAlign: 'center',
    },
    redeemButton: {
        width: '100%',
    },
});
