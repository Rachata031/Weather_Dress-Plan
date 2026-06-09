import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { cityData } from '../data/CityStore';

export default function ProfileScreen() {

  const [weather, setWeather] = useState(null);

  const [profiles] = useState([
    {
      name: 'รชต ทัดทอง',
      branch: 'DT36822N',
      avatar: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
    },
    {
      name: 'วารุณี มากทิพย์',
      branch: 'DT36822N',
      avatar: 'https://cdn-icons-png.flaticon.com/512/4140/4140048.png',
    },
    {
      name: 'วิศรุต อินโต',
      branch: 'DT36822N',
      avatar: 'https://cdn-icons-png.flaticon.com/512/4140/4140061.png',
    },
    {
      name: 'อัญชิษา ปิ่นสุข',
      branch: 'DT36822N',
      avatar: 'https://cdn-icons-png.flaticon.com/512/236/236831.png',
    },
  ]);

  const [active, setActive] = useState(profiles[0]);

  // ✅ FETCH WEATHER
  const fetchWeather = async () => {
    try {
      const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${cityData.latitude}&longitude=${cityData.longitude}&current=temperature_2m`;

      const response = await fetch(url);
      const data = await response.json();

      setWeather(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  const menuItems = [
    { icon: '📍', title: 'เมืองปัจจุบัน', value: cityData.cityName },

    {
      icon: '🌡️',
      title: 'อุณหภูมิ',
      value: weather
        ? `${Math.round(weather.current.temperature_2m)}°C`
        : 'กำลังโหลด...',
    },

    { icon: '🌐', title: 'ภาษา', value: 'ไทย' },

  ];

  return (
    <LinearGradient colors={['#38BDF8', '#1E3A8A']} style={{ flex: 1 }}>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* TITLE */}
        <Text style={{
          fontSize: 26,
          fontWeight: 'bold',
          color: '#fff',
          marginTop: 50,
          marginLeft: 15,
        }}>
          👤 โปรไฟล์
        </Text>

        {/* PROFILE CARD */}
        <View style={{
          backgroundColor: 'rgba(255,255,255,0.15)',
          margin: 15,
          borderRadius: 25,
          padding: 20,
          alignItems: 'center',
        }}>

          <Image
            source={{ uri: active.avatar }}
            style={{
              width: 90,
              height: 90,
              borderRadius: 50,
              marginBottom: 10,
              borderWidth: 3,
              borderColor: '#fff',
            }}
          />

          <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#fff' }}>
            {active.name}
          </Text>

          <Text style={{ color: '#E0F2FE' }}>
            {active.branch}
          </Text>

        </View>

        {/* PROFILE SWITCH */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {profiles.map((p, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => setActive(p)}
              style={{
                backgroundColor: active.name === p.name
                  ? '#fff'
                  : 'rgba(255,255,255,0.25)',
                padding: 10,
                borderRadius: 15,
                marginRight: 10,
                alignItems: 'center',
                width: 90,
              }}
            >
              <Image
                source={{ uri: p.avatar }}
                style={{ width: 40, height: 40, borderRadius: 20 }}
              />

              <Text style={{
                fontSize: 12,
                marginTop: 5,
                color: active.name === p.name ? '#0F172A' : '#fff',
                fontWeight: 'bold',
              }}>
                {p.name.split(' ')[0]}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* SETTINGS */}
        <View style={{ marginTop: 20, paddingHorizontal: 15 }}>
          {menuItems.map((item, index) => (
            <View
              key={index}
              style={{
                backgroundColor: 'rgba(255,255,255,0.95)',
                padding: 15,
                borderRadius: 18,
                marginBottom: 10,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ fontSize: 20, marginRight: 10 }}>
                  {item.icon}
                </Text>
                <Text style={{ fontWeight: 'bold', color: '#0F172A' }}>
                  {item.title}
                </Text>
              </View>

              <Text style={{ color: '#64748B' }}>
                {item.value}
              </Text>

            </View>
          ))}
        </View>

        {/* LOGOUT */}
        <TouchableOpacity
          style={{
            backgroundColor: '#EF4444',
            padding: 18,
            borderRadius: 20,
            margin: 15,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>
            🚪 ออกจากระบบ
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </LinearGradient>
  );
}