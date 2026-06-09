import 'react-native-gesture-handler';
import React from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator, DrawerContentScrollView } from '@react-navigation/drawer';

import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import HomeScreen from './screens/HomeScreen';
import WeatherScreen from './screens/WeatherScreen';
import DressScreen from './screens/DressScreen';
import ActivityScreen from './screens/ActivityScreen';
import SearchScreen from './screens/SearchScreen';
import FavoriteScreen from './screens/FavoriteScreen';
import ProfileScreen from './screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

/* ================= TABNavigator ================= */
function TabNavigator() {
  return (
    <Tab.Navigator
  screenOptions={{
    headerShown: false,
    tabBarActiveTintColor: '#2563EB',
    tabBarInactiveTintColor: '#94A3B8',

    tabBarStyle: {
      position: 'absolute',
      bottom: 15,          // 👈 ยกขึ้นจากขอบล่าง (เพิ่ม/ลดได้)
      left: 15,
      right: 15,

      height: 65,
      paddingBottom: 8,
      paddingTop: 5,

      borderRadius: 20,   // 👈 ทำให้เป็นกล่องลอย
      backgroundColor: '#fff',

      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 10,
      elevation: 5,       // 👈 เงาบน Android
    },
  }}
>
      {/* 🌟 ปรับตรงนี้: เปลี่ยน name จาก "HomeTab" เป็น "Home" */}
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'หน้าหลัก',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="SearchTab"
        component={SearchScreen}
        options={{
          title: 'ค้นหา',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="WeatherTab"
        component={WeatherScreen}
        options={{
          title: 'อากาศ',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cloud" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="DressTab"
        component={DressScreen}
        options={{
          title: 'แต่งตัว',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="shirt" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="ActivityTab"
        component={ActivityScreen}
        options={{
          title: 'กิจกรรม',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="walk" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="FavTab"
        component={FavoriteScreen}
        options={{
          title: 'โปรด',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="star" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

/* ================= CUSTOM DRAWER ================= */
function CustomDrawerContent(props) {
  const { state, navigation } = props;
  const activeRoute = state.routeNames[state.index];

  const Item = ({ label, icon, screen }) => {
    const focused = activeRoute === screen;

    return (
      <TouchableOpacity
        onPress={() => navigation.navigate(screen)}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          padding: 14,
          marginHorizontal: 12,
          marginVertical: 5,
          borderRadius: 14,
          backgroundColor: focused ? '#E0F2FE' : 'transparent',
        }}
      >
        <Ionicons
          name={icon}
          size={22}
          color={focused ? '#2563EB' : '#334155'}
        />
        <Text
          style={{
            marginLeft: 12,
            fontSize: 15,
            fontWeight: '600',
            color: focused ? '#2563EB' : '#0F172A',
          }}
        >
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <DrawerContentScrollView {...props}>
      {/* HEADER */}
      <LinearGradient
        colors={['#2563EB', '#38BDF8']}
        style={{ margin: 12, borderRadius: 18, padding: 18 }}
      >
        <Text style={{ color: '#fff', fontSize: 20, fontWeight: 'bold' }}>
          🌤 Weather App
        </Text>
        <Text style={{ color: '#E0F2FE', marginTop: 4 }}>
          Smart Weather Assistant
        </Text>
      </LinearGradient>

      {/* MENU */}
      <Item label="หน้าหลัก" icon="home-outline" screen="MainApp" />
      <Item label="โปรไฟล์" icon="person-outline" screen="Profile" />
    </DrawerContentScrollView>
  );
}

/* ================= MAIN APP CONTAINER ================= */
export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          headerStyle: { backgroundColor: '#2563EB' },
          headerTintColor: '#fff',
          drawerStyle: { width: 290 },
        }}
      >
        {/* 🌟 ปรับตรงนี้: เปลี่ยนชื่อเล่นกลุ่มภาพใหญ่จาก "Home" เป็น "MainApp" 
            เพื่อป้องกันไม่ให้ชื่อไปตีซ้ำกับหน้าย่อย และนำทางได้สมบูรณ์แบบ */}
        <Drawer.Screen
          name="MainApp"
          component={TabNavigator}
          options={{ title: 'Weather Dress & Plan App' }}
        />

        <Drawer.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ title: 'โปรไฟล์' }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}