import { StyleSheet } from 'react-native';
import { colors } from './colors';

export const globalStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    center: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    glassContainer: {
        backgroundColor: colors.glass,
        borderRadius: 30,
        borderWidth: 1,
        borderColor: colors.glassBorder,
        overflow: 'hidden',
    },
});
