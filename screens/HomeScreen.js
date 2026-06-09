// screens/HomeScreen.js

import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, ScrollView, ActivityIndicator, Image, Platform } from 'react-native'; // ✅ เพิ่ม Platform ตรงนี้

import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from '@react-navigation/native';

import styles from '../styles/AppStyles';
import { cityData } from '../data/CityStore';
import * as Animatable from 'react-native-animatable';

export default function HomeScreen() {
  const [weather, setWeather] = useState(null);
  const [air, setAir] = useState(null);
  const [localTime, setLocalTime] = useState('');

  /* ================= WEATHER + AQI FETCH ================= */
  const fetchAll = async () => {
    try {
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${cityData.latitude}&longitude=${cityData.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&hourly=temperature_2m&timezone=auto`;
      const airUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${cityData.latitude}&longitude=${cityData.longitude}&current=pm2_5,us_aqi&timezone=auto`;

      const [wRes, aRes] = await Promise.all([
        fetch(weatherUrl),
        fetch(airUrl),
      ]);

      const wData = await wRes.json();
      const aData = await aRes.json();

      setWeather(wData);
      setAir(aData);
    } catch (error) {
      console.log("Fetch Error:", error);
    }
  };

  /* ================= AUTO REFRESH WHEN FOCUSED ================= */
  // ✅ แก้ไขจุดที่ 1: ลบ cityData ออกจาก array เพื่อทำตามกฎของ ESLint 
  // ตัว useFocusEffect จะรันทุกครั้งที่ผู้ใช้เปิดกลับมาหน้านี้อยู่แล้ว (ได้ค่าเมืองใหม่แน่นอน)
  useFocusEffect(
    useCallback(() => {
      fetchAll();
    }, []) 
  );

  /* ================= REAL-TIME CLOCK BY TIMEZONE ================= */
  useEffect(() => {
    if (!weather || weather.utc_offset_seconds === undefined) return;

    const updateClock = () => {
      const now = new Date();
      const utcTimestamp = now.getTime() + (now.getTimezoneOffset() * 60000);
      const localTimestamp = utcTimestamp + (weather.utc_offset_seconds * 1000);
      const targetDate = new Date(localTimestamp);

      const hours = String(targetDate.getHours()).padStart(2, '0');
      const minutes = String(targetDate.getMinutes()).padStart(2, '0');
      const seconds = String(targetDate.getSeconds()).padStart(2, '0');
      
      setLocalTime(`${hours}:${minutes}:${seconds}`);
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);

    return () => clearInterval(interval);
  }, [weather]);

  /* ================= WEATHER TEXT MAPPING ================= */
  const getWeatherText = (code) => {
    switch (code) {
      case 0: return '☀️ ท้องฟ้าแจ่มใส';
      case 1:
      case 2:
      case 3: return '⛅ มีเมฆบางส่วน';
      case 45:
      case 48: return '🌫 มีหมอก';
      case 51:
      case 53:
      case 55: return '🌦 ฝนปรอย';
      case 61:
      case 63:
      case 65: return '🌧 ฝนตก';
      case 71:
      case 73:
      case 75: return '❄️ หิมะ';
      case 95: return '⛈ พายุฝนฟ้าคะนอง';
      default: return '🌤 สภาพอากาศปกติ';
    }
  };

  /* ================= AQI LEVEL TEXT & COLORS ================= */
  const getAQIText = (aqi) => {
    if (!aqi) return 'ไม่มีข้อมูล';
    if (aqi <= 50) return 'ดีมาก 😄';
    if (aqi <= 100) return 'ปานกลาง 🙂';
    if (aqi <= 150) return 'เริ่มแย่ 😷';
    if (aqi <= 200) return 'แย่ ⚠️';
    return 'อันตราย ☠️';
  };

  const getAQIColor = (aqi) => {
    if (aqi <= 50) return '#22C55E';
    if (aqi <= 100) return '#FACC15';
    if (aqi <= 150) return '#F97316';
    if (aqi <= 200) return '#EF4444';
    return '#7F1D1D';
  };

  const getDailyTip = (temp) => {
    if (temp >= 35) return 'อากาศร้อนมาก ควรหลีกเลี่ยงการอยู่กลางแดดเป็นเวลานาน';
    if (temp >= 30) return 'ควรพกร่มและดื่มน้ำให้เพียงพอ';
    if (temp <= 20) return 'อากาศเย็น ควรเตรียมเสื้อกันหนาว';
    return 'อากาศกำลังสบาย เหมาะสำหรับทำกิจกรรมกลางแจ้ง';
  };

  const getWeatherTheme = (temp) => {
    if (temp >= 35) {
      return {
        colors: ['#FF512F', '#DD2476'],
        image: 'https://cdn-icons-png.flaticon.com/512/869/869869.png',
      };
    }
    if (temp >= 30) {
      return {
        colors: ['#FDB813', '#FF8C42'],
        image: 'https://cdn-icons-png.flaticon.com/512/3222/3222800.png',
      };
    }
    if (temp >= 20) {
      return {
        colors: ['#38BDF8', '#2563EB'],
        image: 'https://cdn-icons-png.flaticon.com/512/1779/1779940.png',
      };
    }
    return {
      colors: ['#6EE7B7', '#059669'],
      image: 'https://cdn-icons-png.flaticon.com/512/642/642102.png',
    };
  };

  /* ================= LOADING SCREEN ================= */
  if (!weather || !weather.current || !air || !air.current) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={{ marginTop: 10 }}>กำลังโหลดข้อมูลสภาพอากาศ...</Text>
      </View>
    );
  }

  const current = weather.current;
  const aqi = air.current.us_aqi;
  const pm25 = air.current.pm2_5;
  const theme = getWeatherTheme(current.temperature_2m);
  const currentHour = new Date().getHours();

  return (
    <LinearGradient colors={[theme.colors[0], '#F8FAFC']} style={{ flex: 1 }}>
      <ScrollView
  showsVerticalScrollIndicator={false}
  contentContainerStyle={{
    paddingBottom: 80, // 👈 สำคัญมาก (กัน tab บัง)
  }}
>
        
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.location}>📍 {cityData.cityName}</Text>
          <Text style={styles.bell}>🔔</Text>
        </View>

        {/* 🕒 REAL-TIME TIMEZONE CLOCK CARD */}
        <Animatable.View animation="fadeIn" duration={800} style={{ marginHorizontal: 15, marginBottom: 15 }}>
          <View style={{
            backgroundColor: 'rgba(255,255,255,0.25)',
            padding: 15,
            borderRadius: 20,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: 'rgba(255,255,255,0.3)'
          }}>
            <View>
              <Text style={{ color: '#0F172A', fontSize: 14, fontWeight: '600', opacity: 0.7 }}>
                🕒 เวลาท้องถิ่นประจำเมือง
              </Text>
              <Text style={{ color: '#0F172A', fontSize: 13, marginTop: 2, opacity: 0.6 }}>
                โซนเวลา: {weather.timezone}
              </Text>
            </View>
            {/* ✅ แก้ไขจุดที่ 2: เปลี่ยนจาก 'Platform' เป็น Platform วัตถุของแท้ */}
            <Text style={{ 
              color: '#0F172A', 
              fontSize: 24, 
              fontWeight: 'bold', 
              fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' 
            }}>
              {localTime || '--:--:--'}
            </Text>
          </View>
        </Animatable.View>

        {/* WEATHER CARD */}
        <Animatable.View animation="fadeInDown" duration={900}>
          <LinearGradient colors={theme.colors} style={styles.weatherCard}>
            <View>
              <Text style={styles.weatherTitle}>สภาพอากาศวันนี้</Text>
              <Text style={styles.temp}>
                {Math.round(current.temperature_2m)}°C
              </Text>
              <Text style={styles.status}>
                {getWeatherText(current.weather_code)}
              </Text>
              <Text style={styles.feels}>{cityData.country}</Text>
            </View>
            <Image source={{ uri: theme.image }} style={styles.weatherImage} />
          </LinearGradient>
        </Animatable.View>

        {/* HOURLY FORECAST */}
        <Text style={styles.sectionTitle}>พยากรณ์รายชั่วโมง</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 10 }}>
          {weather.hourly.time
            .slice(currentHour, currentHour + 12)
            .map((time, index) => (
              <View key={index} style={styles.hourCard}>
                <Text>{time.substring(11, 16)}</Text>
                <Text style={styles.hourIcon}>☀️</Text>
                <Text>
                  {Math.round(weather.hourly.temperature_2m[currentHour + index])}°
                </Text>
              </View>
            ))}
        </ScrollView>

        {/* INFO GRID CARDS */}
        <View style={styles.grid}>
          <View style={styles.infoCard}>
            <Text style={styles.infoIcon}>🌡</Text>
            <Text style={styles.infoLabel}>อุณหภูมิ</Text>
            <Text style={styles.infoValue}>{Math.round(current.temperature_2m)}°C</Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoIcon}>💧</Text>
            <Text style={styles.infoLabel}>ความชื้น</Text>
            <Text style={styles.infoValue}>{current.relative_humidity_2m}%</Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoIcon}>🌬</Text>
            <Text style={styles.infoLabel}>ลม</Text>
            <Text style={styles.infoValue}>{Math.round(current.wind_speed_10m)} km/h</Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoIcon}>🌐</Text>
            <Text style={styles.infoLabel}>ประเทศ</Text>
            <Text style={styles.infoValue} numberOfLines={1}>{cityData.country}</Text>
          </View>
        </View>

        {/* AQI CARD */}
        <Animatable.View animation="fadeInUp" duration={900} style={{ marginTop: 10 }}>
          <LinearGradient
            colors={[getAQIColor(aqi), '#1E293B']}
            start={{x: 0, y: 0}} end={{x: 1, y: 1}}
            style={styles.weatherCard}>
            <View style={{ flex: 1, justifyContent: 'center' }}>
              <Text style={styles.weatherTitle}>คุณภาพอากาศ</Text>
              <Text style={styles.temp}>{aqi}</Text>
              <Text style={styles.status}>{getAQIText(aqi)}</Text>
              <Text style={styles.feels}>PM2.5: {pm25} µg/m³</Text>
            </View>
            <Image
              source={{ uri: 'https://cdn-icons-png.flaticon.com/512/4005/4005901.png' }}
              style={styles.weatherImage}
            />
          </LinearGradient>
        </Animatable.View>

        {/* DAILY TIP */}
        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>💡 คำแนะนำ</Text>
          <Text style={styles.tipText}>
            {getDailyTip(current.temperature_2m)}
          </Text>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </LinearGradient>
  );
}