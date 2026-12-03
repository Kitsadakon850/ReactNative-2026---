import React from "react";
import { ScrollView, Text, View } from "react-native";
import Bmi from "@/components/week5/Bmi";
import Heartbeat from "@/components/week5/Heartbeat";

export default function Health() {
  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        backgroundColor: "lightblue",
        justifyContent: "center",
        padding: 20,
      }}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
    >
      {/* แถบแสดงชื่อและรหัสนักศึกษาด้านบน */}
      <View
        style={{
          backgroundColor: "white",
          padding: 12,
          borderRadius: 10,
          alignItems: "center",
          marginBottom: 5,
        }}
      >
        <Text style={{ fontSize: 18, fontWeight: "bold", color: "#1E293B" }}>
          kitsadakon aiduang
        </Text>
        <Text style={{ fontSize: 16, color: "#334155", marginTop: 2 }}>
          67122420038
        </Text>
      </View>

      <Bmi />
      <Heartbeat />
    </ScrollView>
  );
}