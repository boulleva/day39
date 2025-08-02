import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";

export default function BMIScreen() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);

  const calculateBMI = () => {
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    const result = w / (h * h);
    setBmi(result);
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Berat (kg)"
        keyboardType="numeric"
        value={weight}
        onChangeText={setWeight}
      />
      <TextInput
        placeholder="Tinggi (cm)"
        keyboardType="numeric"
        value={height}
        onChangeText={setHeight}
      />
      <Button title="Hitung BMI" onPress={calculateBMI} />
      {bmi && <Text>BMI Anda: {bmi.toFixed(2)}</Text>}
    </View>
  );
}
