import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  ActivityIndicator,
} from 'react-native';

import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

import styles from '../styles/AppStyles';
import { cityData } from '../data/CityStore';

export default function ActivityScreen() {

  const [temp, setTemp] = useState(null);

  const fetchWeather = async () => {
    try {
      const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${cityData.latitude}&longitude=${cityData.longitude}&current=temperature_2m`;

      const res = await fetch(url);
      const data = await res.json();

      setTemp(data.current.temperature_2m);

    } catch (error) {
      console.log(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchWeather();
    }, [])
  );

  // 🌈 THEME BACKGROUND
  const getTheme = (t) => {
    if (t >= 35) return ['#ff512f', '#dd2476']; // ร้อนมาก
    if (t >= 30) return ['#f7971e', '#ffd200']; // ร้อน
    if (t >= 20) return ['#38bdf8', '#2563eb']; // ปกติ
    return ['#60a5fa', '#1e3a8a']; // เย็น
  };

  // 🧠 SMART RECOMMENDATION
  const getRecommend = (t) => {
    if (t >= 35) {
      return {
        good: [
          { name: 'ว่ายน้ำ', image: 'https://cdn-icons-png.flaticon.com/512/2964/2964514.png' },
          { name: 'อยู่ในที่ร่ม', image: 'https://cdn-icons-png.flaticon.com/512/1048/1048953.png' },
        ],
        bad: [
          { name: 'วิ่งกลางแดด', image: 'https://cdn-icons-png.flaticon.com/512/1864/1864521.png' },
          { name: 'ปีนเขา', image: 'https://cdn-icons-png.flaticon.com/512/854/854878.png' },
        ],
        mood: '🔥 ร้อนมาก'
      };
    }

    if (t >= 30) {
      return {
        good: [
          { name: 'ปั่นจักรยาน', image: 'https://cdn-icons-png.flaticon.com/512/2972/2972185.png' },
          { name: 'เดินเล่น', image: 'https://cdn-icons-png.flaticon.com/512/3048/3048122.png' },
        ],
        bad: [
          { name: 'ออกแรงหนัก', image: 'https://cdn-icons-png.flaticon.com/512/1048/1048953.png' },
        ],
        mood: '🌤 ร้อน'
      };
    }

    return {
      good: [
        { name: 'วิ่ง', image: 'https://cdn-icons-png.flaticon.com/512/1864/1864521.png' },
        { name: 'ออกกำลังกาย', image: 'https://cdn-icons-png.flaticon.com/512/3048/3048122.png' },
      ],
      bad: [
        { name: 'กิจกรรมหนัก', image: 'https://cdn-icons-png.flaticon.com/512/854/854878.png' },
      ],
      mood: '❄️ เย็นสบาย'
    };
  };

  if (!temp) {
    return (
      <LinearGradient colors={['#38BDF8', '#2563EB']} style={{ flex: 1 }}>
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      </LinearGradient>
    );
  }

  const theme = getTheme(temp);
  const data = getRecommend(temp);

  return (
    <LinearGradient colors={theme} style={{ flex: 1 }}>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* TITLE */}
        <Text style={{
          fontSize: 26,
          fontWeight: 'bold',
          color: '#fff',
          marginTop: 50,
          marginLeft: 15,
        }}>
          🎯 กิจกรรมแนะนำ
        </Text>

        {/* HEADER */}
        <View style={{
          margin: 15,
          padding: 20,
          borderRadius: 25,
          backgroundColor: 'rgba(255,255,255,0.2)',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <View>
            <Text style={{ fontSize: 42, color: '#fff', fontWeight: 'bold' }}>
              {Math.round(temp)}°
            </Text>

            <Text style={{ color: '#fff', fontSize: 16 }}>
              {data.mood}
            </Text>
          </View>

          <Text style={{ fontSize: 55 }}>
            {temp >= 35 ? '🔥' : temp >= 30 ? '🌤' : '❄️'}
          </Text>
        </View>

        {/* GOOD */}
        <Section title="✅ เหมาะสำหรับวันนี้">

          {data.good.map((item, i) => (
            <ActivityCard key={i} item={item} />
          ))}

        </Section>

        {/* BAD */}
        <Section title="❌ ไม่แนะนำ">

          {data.bad.map((item, i) => (
            <ActivityCard key={i} item={item} bad />
          ))}

        </Section>

        <View style={{ height: 30 }} />

      </ScrollView>

    </LinearGradient>
  );
}

/* ================= UI ================= */

const Section = ({ title, children }) => (
  <View style={{
    margin: 15,
    padding: 15,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.92)',
  }}>
    <Text style={{
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 10,
      color: '#0F172A',
    }}>
      {title}
    </Text>
    {children}
  </View>
);

const ActivityCard = ({ item, bad }) => (
  <View style={{
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 18,
    marginBottom: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  }}>

    <View style={{
      backgroundColor: bad ? '#fee2e2' : '#dcfce7',
      padding: 10,
      borderRadius: 15,
      marginRight: 12,
    }}>
      <Image
        source={{ uri: item.image }}
        style={{ width: 50, height: 50 }}
      />
    </View>

    <View style={{ flex: 1 }}>
      <Text style={{
        fontSize: 16,
        fontWeight: 'bold',
        color: '#0F172A',
      }}>
        {item.name}
      </Text>

      <Text style={{
        color: '#64748B',
        marginTop: 3,
      }}>
        {bad ? 'ควรหลีกเลี่ยงในสภาพอากาศนี้' : 'เหมาะกับสภาพอากาศวันนี้'}
      </Text>
    </View>

  </View>
);