import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker"; // pastikan sudah install
import axios from "axios";

type WeatherData = {
  temperature: number;
  humidity: number;
  condition: string;
};

export default function WeatherScreen() {
  const [provinces, setProvinces] = useState<string[]>([]);
  const [selected, setSelected] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);

  // Ambil daftar provinsi
  useEffect(() => {
    axios
      .get<string[]>("https://weather-api-tau-six.vercel.app/provinces")
      .then((res) => {
        console.log("Daftar provinsi:", res.data);
        setProvinces(res.data);
      })
      .catch((err) => {
        console.error("Gagal ambil provinsi:", err);
      });
  }, []);

  // Ambil data cuaca jika provinsi dipilih
  useEffect(() => {
    if (selected) {
      setLoading(true);
      axios
        .get<WeatherData>(
          `https://weather-api-tau-six.vercel.app/weather/${selected}`
        )
        .then((res) => {
          console.log("Data cuaca:", res.data);
          setWeather(res.data);
        })
        .catch((err) => {
          console.error("Gagal ambil data cuaca:", err);
        })
        .finally(() => setLoading(false));
    }
  }, [selected]);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Pilih Provinsi:</Text>

      {provinces.length > 0 ? (
        <Picker
          selectedValue={selected}
          onValueChange={(value) => setSelected(value)}
          style={styles.picker}
        >
          <Picker.Item label="-- Pilih Provinsi --" value="" />
          {provinces.map((prov) => (
            <Picker.Item label={prov} value={prov} key={prov} />
          ))}
        </Picker>
      ) : (
        <Text>Memuat daftar provinsi...</Text>
      )}

      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : weather ? (
        <View style={styles.weatherBox}>
          <Text style={styles.weatherText}>
            🌡️ Suhu: {weather.temperature}°C
          </Text>
          <Text style={styles.weatherText}>
            💧 Kelembapan: {weather.humidity}%
          </Text>
          <Text style={styles.weatherText}>⛅ Cuaca: {weather.condition}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  label: { fontSize: 18, marginBottom: 10 },
  picker: { height: 50, marginBottom: 20 },
  weatherBox: {
    marginTop: 20,
    padding: 15,
    borderRadius: 10,
    backgroundColor: "#f2f2f2",
  },
  weatherText: { fontSize: 16, marginBottom: 5 },
});
