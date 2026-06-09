import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

import { cityData } from '../data/CityStore';

export default function DressScreen() {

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

  /* ================= THEME ================= */

  const getTheme = (t) => {
    if (t >= 35) return ['#FF512F', '#DD2476'];
    if (t >= 30) return ['#F7971E', '#FFD200'];
    if (t >= 20) return ['#38BDF8', '#2563EB'];
    return ['#93C5FD', '#1E3A8A'];
  };

  const getType = (t) => {
    if (t >= 35) return 'ร้อนมาก 🔥';
    if (t >= 30) return 'ร้อน ☀️';
    if (t >= 20) return 'สบาย 🌤';
    return 'เย็น ❄️';
  };

  /* ================= DATA (emoji only) ================= */

  const getRecommend = (t) => {
    if (t >= 35) {
      return {
        good: [
          { text: 'เสื้อยืดบาง', emoji: '👕' },
          { text: 'กางเกงขาสั้น', emoji: '🩳' },
          { text: 'แว่นกันแดด', emoji: '🕶' },
        ],
        bad: [
          { text: 'เสื้อกันหนาว', emoji: '🧥' },
          { text: 'ผ้าพันคอ', emoji: '🧣' },
        ],
      };
    }

    if (t >= 30) {
      return {
        good: [
          { text: 'เสื้อผ้าบาง', emoji: '👕' },
          { text: 'กางเกงผ้า', emoji: '👖' },
          { text: 'หมวก', emoji: '🧢' },
        ],
        bad: [
          { text: 'เสื้อหนา', emoji: '🧥' },
        ],
      };
    }

    if (t >= 20) {
      return {
        good: [
          { text: 'เสื้อยืด', emoji: '👕' },
          { text: 'กางเกงยีนส์', emoji: '👖' },
          { text: 'รองเท้าผ้าใบ', emoji: '👟' },
        ],
        bad: [
          { text: 'เสื้อขนสัตว์', emoji: '🧥' },
        ],
      };
    }

    return {
      good: [
        { text: 'เสื้อแขนยาว', emoji: '🧥' },
        { text: 'เสื้อกันหนาว', emoji: '🧥' },
        { text: 'กางเกงขายาว', emoji: '👖' },
      ],
      bad: [
        { text: 'เสื้อแขนสั้น', emoji: '👕' },
      ],
    };
  };

  /* ================= UI ================= */

  if (!temp) {
    return (
      <LinearGradient colors={['#38BDF8', '#2563EB']} style={{ flex: 1 }}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      </LinearGradient>
    );
  }

  const theme = getTheme(temp);
  const rec = getRecommend(temp);

  return (
    <LinearGradient colors={theme} style={{ flex: 1 }}>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <Text style={{
          fontSize: 26,
          fontWeight: 'bold',
          color: '#fff',
          marginTop: 55,
          marginLeft: 15,
        }}>
          👕 การแต่งตัววันนี้
        </Text>

        <Text style={{
          marginLeft: 15,
          marginTop: 5,
          color: '#E0F2FE',
        }}>
          อุณหภูมิ {Math.round(temp)}° • {getType(temp)}
        </Text>

        {/* MAIN CARD */}
        <View style={{
          backgroundColor: 'rgba(255,255,255,0.25)',
          margin: 15,
          padding: 20,
          borderRadius: 25,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <View>
            <Text style={{
              fontSize: 48,
              fontWeight: 'bold',
              color: '#fff',
            }}>
              {Math.round(temp)}°
            </Text>

            <Text style={{ color: '#fff' }}>
              {getType(temp)}
            </Text>
          </View>

          <Text style={{ fontSize: 55 }}>
            {temp >= 35 ? '🔥' : temp >= 20 ? '🌤' : '❄️'}
          </Text>
        </View>

        {/* GOOD */}
        <Section title="✅ แนะนำให้ใส่">
          {rec.good.map((item, i) => (
            <Card key={i} item={item} />
          ))}
        </Section>

        {/* BAD */}
        <Section title="❌ ไม่แนะนำ">
          {rec.bad.map((item, i) => (
            <Card key={i} item={item} danger />
          ))}
        </Section>

        <View style={{ height: 30 }} />

      </ScrollView>

    </LinearGradient>
  );
}

/* ================= COMPONENT ================= */

const Section = ({ title, children }) => (
  <View style={{
    backgroundColor: 'rgba(255,255,255,0.92)',
    margin: 15,
    padding: 15,
    borderRadius: 20,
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

const Card = ({ item, danger }) => (
  <View style={{
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: danger ? '#FEE2E2' : '#ECFDF5',
    padding: 12,
    borderRadius: 15,
    marginBottom: 10,
  }}>

    {/* EMOJI ONLY */}
    <Text style={{ fontSize: 24, marginRight: 12 }}>
      {item.emoji}
    </Text>

    <Text style={{
      fontSize: 16,
      fontWeight: '600',
      color: '#0F172A',
    }}>
      {item.text}
    </Text>

  </View>
);