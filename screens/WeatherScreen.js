import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Animatable from 'react-native-animatable';

import styles from '../styles/AppStyles';
import { cityData } from '../data/CityStore';

export default function WeatherScreen() {

  const [weather, setWeather] = useState(null);

  const fetchWeather = async () => {
    try {
      const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${cityData.latitude}&longitude=${cityData.longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto`;

      const res = await fetch(url);
      const data = await res.json();

      setWeather(data);

    } catch (err) {
      console.log(err);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchWeather();
    }, [])
  );

  // 🌤 ICON
  const getWeatherIcon = (code) => {
    if (code === 0) return '☀️';
    if ([1,2,3].includes(code)) return '⛅';
    if ([45,48].includes(code)) return '🌫';
    if ([51,53,55,61,63,65].includes(code)) return '🌧';
    if ([71,73,75].includes(code)) return '❄️';
    if ([95].includes(code)) return '⛈';
    return '🌤';
  };

  // 🌈 THEME
  const getTheme = (code) => {
    if (code === 0) return ['#60A5FA', '#1E3A8A'];
    if ([1,2,3].includes(code)) return ['#93C5FD', '#2563EB'];
    if ([45,48].includes(code)) return ['#CBD5E1', '#64748B'];
    if ([51,53,55,61,63,65].includes(code)) return ['#38BDF8', '#0EA5E9'];
    if ([71,73,75].includes(code)) return ['#E0F2FE', '#60A5FA'];
    if ([95].includes(code)) return ['#1E293B', '#334155'];
    return ['#38BDF8', '#2563EB'];
  };

  // LOADING
  if (!weather || !weather.daily) {
    return (
      <LinearGradient
        colors={['#38BDF8', '#2563EB']}
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ActivityIndicator size="large" color="#fff" />
        <Text style={{ color: '#fff', marginTop: 10 }}>
          กำลังโหลดข้อมูล...
        </Text>
      </LinearGradient>
    );
  }

  const code = weather.daily.weather_code[0];
  const theme = getTheme(code);

  return (
    <LinearGradient colors={theme} style={{ flex: 1 }}>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <Animatable.View animation="fadeInDown" duration={800}>
          <View style={{
            marginTop: 50,
            marginHorizontal: 15,
            backgroundColor: 'rgba(255,255,255,0.18)',
            padding: 18,
            borderRadius: 22,
          }}>
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#fff' }}>
              📍 {cityData.cityName}
            </Text>
            <Text style={{ color: '#E0F2FE' }}>
              🌤 รายงานพยากรณ์อากาศ 7 วัน
            </Text>
          </View>
        </Animatable.View>

        {/* SUNRISE */}
        <Text style={{
          marginLeft: 15,
          marginTop: 20,
          fontSize: 18,
          fontWeight: 'bold',
          color: '#fff',
        }}>
          🌅 พระอาทิตย์
        </Text>

        <Animatable.View animation="fadeInUp" delay={200}>
          <View style={cardStyle}>
            <Text>🌄 ขึ้น: {weather.daily.sunrise[0].substring(11,16)}</Text>
          </View>

          <View style={cardStyle}>
            <Text>🌇 ตก: {weather.daily.sunset[0].substring(11,16)}</Text>
          </View>
        </Animatable.View>

        {/* TITLE */}
        <Text style={{
          marginLeft: 15,
          marginTop: 20,
          fontSize: 18,
          fontWeight: 'bold',
          color: '#fff',
        }}>
          📅 7-Day Forecast
        </Text>

        {/* FORECAST */}
        {weather.daily.time.map((day, index) => (

          <Animatable.View
            key={index}
            animation="fadeInUp"
            delay={index * 50}
          >
            <View style={forecastCard}>

              <View>
                <Text style={{ fontWeight: 'bold', fontSize: 16 }}>
                  {day}
                </Text>

                <Text style={{ color: '#64748B' }}>
                  สูง {Math.round(weather.daily.temperature_2m_max[index])}°
                </Text>

                <Text style={{ color: '#64748B' }}>
                  ต่ำ {Math.round(weather.daily.temperature_2m_min[index])}°
                </Text>
              </View>

              <Text style={{ fontSize: 30 }}>
                {getWeatherIcon(weather.daily.weather_code[index])}
              </Text>

            </View>
          </Animatable.View>

        ))}

        <View style={{ height: 40 }} />

      </ScrollView>
    </LinearGradient>
  );
}

// 🎨 CARD STYLE (สวยขึ้นแบบ glass)
const cardStyle = {
  backgroundColor: 'rgba(255,255,255,0.90)',
  padding: 15,
  borderRadius: 18,
  marginHorizontal: 15,
  marginTop: 10,
};

// 🎨 FORECAST CARD
const forecastCard = {
  backgroundColor: 'rgba(255,255,255,0.88)',
  marginHorizontal: 15,
  marginTop: 10,
  padding: 15,
  borderRadius: 18,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
};