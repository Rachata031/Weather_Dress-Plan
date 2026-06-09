import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  TextInput,
} from 'react-native';

import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

import styles from '../styles/AppStyles';
import { setCityData } from '../data/CityStore';

export default function FavoriteScreen() {

  const [weather, setWeather] = useState(null);

  const [favorites, setFavorites] = useState([
    {
      city: 'Bangkok',
      country: 'Thailand',
      latitude: 13.7563,
      longitude: 100.5018,
      image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=500',
    },
  ]);

  const [selected, setSelected] = useState(favorites[0]);

  const [keyword, setKeyword] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🌦 fetch weather (สำคัญ: useCallback กัน ESLint)
  const fetchWeather = useCallback(async (city = selected) => {
    if (!city) return;

    try {
      const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,weather_code`;

      const res = await fetch(url);
      const data = await res.json();

      setWeather(data.current);

    } catch (error) {
      console.log(error);
    }
  }, [selected]);

  // 🔄 โหลดใหม่ตอนเข้าหน้านี้
  useFocusEffect(
    useCallback(() => {
      fetchWeather(selected);
    }, [fetchWeather, selected])
  );

  // 🔍 search city (เหมือน SearchScreen)
  const searchCity = async (text) => {
    setKeyword(text);

    if (text.length < 2) {
      setResults([]);
      return;
    }

    try {
      setLoading(true);

      const url =
        `https://geocoding-api.open-meteo.com/v1/search?name=${text}&count=5&language=en&format=json`;

      const res = await fetch(url);
      const data = await res.json();

      setResults(data.results || []);

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // ➕ เพิ่มเมืองโปรด
  const addFavoriteCity = (city) => {

    const newCity = {
      city: city.name,
      country: city.country || 'Unknown',
      latitude: city.latitude,
      longitude: city.longitude,
      image: 'https://images.unsplash.com/photo-1508051123996-69f8caf4891d?w=500',
    };

    setFavorites(prev => [...prev, newCity]);
    setResults([]);
    setKeyword('');
  };

  // 📍 เลือกเมือง
  const selectCity = (city) => {

    setSelected(city);

    setCityData({
      cityName: city.city,
      latitude: city.latitude,
      longitude: city.longitude,
      country: city.country,
    });

    fetchWeather(city);
  };

  // 🌈 theme สีพื้นหลัง
  const getTheme = (temp) => {
    if (!temp) return ['#38BDF8', '#2563EB'];
    if (temp >= 30) return ['#FF512F', '#DD2476'];
    if (temp >= 20) return ['#38BDF8', '#2563EB'];
    return ['#93C5FD', '#1E3A8A'];
  };

  if (!weather) {
    return (
      <LinearGradient colors={['#38BDF8', '#2563EB']} style={styles.loading}>
        <ActivityIndicator size="large" color="#fff" />
      </LinearGradient>
    );
  }

  const theme = getTheme(weather.temperature_2m);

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
          ⭐ เมืองโปรด
        </Text>

        {/* SEARCH BOX */}
        <View style={{ margin: 15 }}>

          <TextInput
            value={keyword}
            onChangeText={searchCity}
            placeholder="ค้นหาเมืองเพื่อเพิ่ม..."
            style={{
              backgroundColor: '#fff',
              borderRadius: 12,
              padding: 12,
            }}
          />

          {loading && (
            <ActivityIndicator style={{ marginTop: 10 }} />
          )}

          {results.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => addFavoriteCity(item)}
              style={{
                backgroundColor: '#fff',
                padding: 12,
                marginTop: 8,
                borderRadius: 12,
              }}
            >
              <Text style={{ fontWeight: 'bold' }}>
                📍 {item.name}
              </Text>
              <Text style={{ color: '#64748B' }}>
                {item.country}
              </Text>
            </TouchableOpacity>
          ))}

        </View>

        {/* CURRENT CITY */}
        <View style={{
          backgroundColor: 'rgba(255,255,255,0.2)',
          margin: 15,
          padding: 20,
          borderRadius: 20,
        }}>

          <Text style={{
            fontSize: 40,
            fontWeight: 'bold',
            color: '#fff',
          }}>
            {Math.round(weather.temperature_2m)}°
          </Text>

          <Text style={{ color: '#fff' }}>
            📍 {selected.city}
          </Text>

        </View>

        {/* FAVORITES LIST */}
        {favorites.map((item, index) => (

          <TouchableOpacity
            key={index}
            onPress={() => selectCity(item)}
          >

            <View style={{
              backgroundColor:
                item.city === selected.city ? '#DBEAFE' : '#fff',
              margin: 15,
              borderRadius: 15,
              flexDirection: 'row',
              overflow: 'hidden',
            }}>

              <Image
                source={{ uri: item.image }}
                style={{ width: 80, height: 80 }}
              />

              <View style={{ flex: 1, padding: 10 }}>
                <Text style={{ fontSize: 16, fontWeight: 'bold' }}>
                  {item.city}
                </Text>
                <Text>{item.country}</Text>
              </View>

              <Text style={{ padding: 10, fontSize: 18 }}>
                {item.city === selected.city ? '✔' : ''}
              </Text>

            </View>

          </TouchableOpacity>

        ))}

        <View style={{ height: 30 }} />

      </ScrollView>

    </LinearGradient>
  );
}