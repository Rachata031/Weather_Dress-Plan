import React from 'react';
import { createDrawerNavigator, DrawerContentScrollView } from '@react-navigation/drawer';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur'; // ⭐ สำคัญ

import HomeScreen from '../screens/HomeScreen';
import ActivityScreen from '../screens/ActivityScreen';
import DressScreen from '../screens/DressScreen';
import ProfileScreen from '../screens/ProfileScreen';
import FavoriteScreen from '../screens/FavoriteScreen';

const Drawer = createDrawerNavigator();

/* ================= GLASS HEADER ================= */
function GlassHeader() {
  return (
    <BlurView
      intensity={80}              // ⭐ ความเบลอ
      tint="light"               // light / dark / default
      style={{
        flex: 1,
        backgroundColor: 'rgba(255,255,255,0.2)', // iOS glass layer
      }}
    >
      <LinearGradient
        colors={['rgba(56,189,248,0.35)', 'rgba(37,99,235,0.35)']}
        style={{
          flex: 1,
          paddingLeft: 15,
          justifyContent: 'center',
        }}
      >
        <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>
          🌤 Weather App
        </Text>
      </LinearGradient>
    </BlurView>
  );
}

/* ================= DRAWER ================= */
export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerTransparent: true,

        // ⭐ GLASS HEADER HERE
        headerBackground: () => <GlassHeader />,

        headerTintColor: '#fff',
        headerShadowVisible: false,

        drawerStyle: {
          backgroundColor: '#fff',
          width: 290,
        },
      }}
    >
      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="Activity" component={ActivityScreen} />
      <Drawer.Screen name="Dress" component={DressScreen} />
      <Drawer.Screen name="Favorite" component={FavoriteScreen} />
      <Drawer.Screen name="Profile" component={ProfileScreen} />
    </Drawer.Navigator>
  );
}