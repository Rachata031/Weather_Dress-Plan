import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import styles from '../styles/AppStyles';
import { setCityData } from '../data/CityStore';

export default function SearchScreen({ navigation }) {

  const [keyword, setKeyword] = useState('');
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchCity = async (text) => {

    setKeyword(text);

    if (text.length < 2) {
      setCities([]);
      return;
    }

    try {
      setLoading(true);

      const url =
        `https://geocoding-api.open-meteo.com/v1/search?name=${text}&count=20&language=en&format=json`;

      const response = await fetch(url);
      const data = await response.json();

      setCities(data.results || []);

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const selectCity = (city) => {

    setCityData({
      cityName: city.name,
      latitude: city.latitude,
      longitude: city.longitude,
      country: city.country,
    });

    navigation.navigate('Home');
  };

  return (
    <LinearGradient
      colors={['#0F172A', '#1E3A8A', '#E0F2FE']}
      style={{ flex: 1 }}
    >

      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
      >

        {/* HEADER */}
        <View style={{
          padding: 20,
          marginTop: 40,
        }}>

          <Text style={{
            fontSize: 26,
            fontWeight: 'bold',
            color: '#fff',
          }}>
            🔍 ค้นหาเมือง
          </Text>

          <Text style={{
            color: '#E0F2FE',
            marginTop: 5,
          }}>
            ค้นหาเมืองทั่วโลกแบบเรียลไทม์
          </Text>

        </View>

        {/* SEARCH BOX */}
        <View style={{
          marginHorizontal: 15,
          backgroundColor: 'rgba(255,255,255,0.15)',
          borderRadius: 20,
          paddingHorizontal: 15,
          paddingVertical: 5,
          backdropFilter: 'blur(10px)',
        }}>

          <TextInput
            placeholder="พิมพ์ชื่อเมือง เช่น Bangkok, Tokyo"
            placeholderTextColor="#CBD5E1"
            value={keyword}
            onChangeText={searchCity}
            style={{
              color: '#fff',
              fontSize: 16,
            }}
          />

        </View>

        {/* LOADING */}
        {loading && (
          <ActivityIndicator
            size="large"
            color="#fff"
            style={{ marginTop: 20 }}
          />
        )}

        {/* RESULT LIST */}
        <View style={{ marginTop: 20, paddingHorizontal: 15 }}>

          {!loading &&
            cities.map((city, index) => (

              <TouchableOpacity
                key={index}
                onPress={() => selectCity(city)}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.15)',
                  padding: 15,
                  borderRadius: 18,
                  marginBottom: 12,
                }}
              >

                <Text style={{
                  fontSize: 18,
                  fontWeight: 'bold',
                  color: '#fff',
                }}>
                  📍 {city.name}
                </Text>

                <Text style={{
                  color: '#E0F2FE',
                  marginTop: 5,
                }}>
                  {city.country}
                </Text>

                <Text style={{
                  color: '#94A3B8',
                  fontSize: 12,
                  marginTop: 4,
                }}>
                  Lat: {city.latitude} | Lon: {city.longitude}
                </Text>

              </TouchableOpacity>

            ))
          }

          {!loading &&
            keyword.length > 1 &&
            cities.length === 0 && (
              <Text style={{
                textAlign: 'center',
                marginTop: 30,
                color: '#CBD5E1',
              }}>
                ไม่พบข้อมูลเมือง
              </Text>
            )}

        </View>

        <View style={{ height: 40 }} />

      </ScrollView>

    </LinearGradient>
  );
}