import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="calculator" options={{ title: "Kalkulator" }} />
      <Tabs.Screen name="bmi" options={{ title: "BMI Kalkulator" }} />
      <Tabs.Screen name="weather" options={{ title: "Cuaca" }} />
    </Tabs>
  );
}
