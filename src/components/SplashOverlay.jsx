import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  Animated,
  ActivityIndicator,
  Platform,
  StyleSheet,
} from 'react-native';
import { COLORS, RADIUS } from '../theme/theme';

const USE_NATIVE = Platform.OS !== 'web';

export default function SplashOverlay({ onFinish }) {
  const containerOpacity = useRef(new Animated.Value(1)).current;
  const logoScale = useRef(new Animated.Value(0.75)).current;
  const contentOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 6,
        tension: 90,
        useNativeDriver: USE_NATIVE,
      }),
      Animated.timing(contentOpacity, {
        toValue: 1,
        duration: 450,
        useNativeDriver: USE_NATIVE,
      }),
    ]).start();

    const timer = setTimeout(() => {
      Animated.timing(containerOpacity, {
        toValue: 0,
        duration: 380,
        useNativeDriver: USE_NATIVE,
      }).start(() => onFinish?.());
    }, 1500);

    return () => clearTimeout(timer);
  }, [containerOpacity, contentOpacity, logoScale, onFinish]);

  return (
    <Animated.View style={[styles.container, { opacity: containerOpacity }]}>
      <Animated.View
        style={[
          styles.centerBox,
          { opacity: contentOpacity, transform: [{ scale: logoScale }] },
        ]}
      >
        <View style={styles.logoCircle}>
          <Image
            source={require('../../assets/images/logo_sistema.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>J. LACRUZ C.A.</Text>
        <Text style={styles.subtitle}>MULTISERVICIOS GENERALES</Text>

        <View style={styles.rifPill}>
          <Text style={styles.rifText}>RIF: J-412-92701</Text>
        </View>
      </Animated.View>

      <View style={styles.footer}>
        <ActivityIndicator size="small" color="#90CAF9" />
        <Text style={styles.loadingText}>Cargando aplicación...</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
  },
  centerBox: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  logoCircle: {
    width: 126,
    height: 126,
    borderRadius: 63,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  logo: {
    width: 84,
    height: 84,
  },
  title: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 1,
  },
  subtitle: {
    color: '#BFD7FF',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.5,
    marginTop: 4,
  },
  rifPill: {
    marginTop: 14,
    backgroundColor: 'rgba(255,255,255,0.14)',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: 'rgba(144, 202, 249, 0.35)',
  },
  rifText: {
    color: '#E3F2FD',
    fontSize: 11,
    fontWeight: '700',
  },
  footer: {
    position: 'absolute',
    bottom: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  loadingText: {
    color: '#BFD7FF',
    fontSize: 12,
    fontWeight: '600',
  },
});