import { View, Text, TextInput, Button } from "react-native";
import { useState } from "react";

export default function CalculatorPage() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState<number | null>(null);

  return (
    <View style={{ padding: 20 }}>
      <Text>Kalkulator Sederhana</Text>
      <TextInput
        placeholder="Angka pertama"
        keyboardType="numeric"
        value={a}
        onChangeText={setA}
      />
      <TextInput
        placeholder="Angka kedua"
        keyboardType="numeric"
        value={b}
        onChangeText={setB}
      />
      <Button title="Tambah" onPress={() => setResult(Number(a) + Number(b))} />
      <Text>Hasil: {result}</Text>
    </View>
  );
}
