// app/index.tsx
import { View, Text, Pressable } from "react-native";


export default function HomeScreen() {


  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
      }}
    >
      <Text style={{ fontSize: 24, fontWeight: "600" }}>
        Elmony React Native (Expo)
      </Text>

    </View>
  );
}
