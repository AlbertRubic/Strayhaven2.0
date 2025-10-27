import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ref, onValue } from "firebase/database";
import { db } from "../firebaseConfig";

export default function HomeScreen({ navigation }) {
  const [dogFood, setDogFood] = useState(0);
  const [catFood, setCatFood] = useState(0);

  // ✅ Firebase listener
  useEffect(() => {
    const foodRef = ref(db, "foodLevels/");
    const unsubscribe = onValue(foodRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setDogFood(data.dogFood || 0);
        setCatFood(data.catFood || 0);
      }
    });
    return () => unsubscribe();
  }, []);

  // ✅ Logout confirmation
  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: () => navigation.replace("Login") },
    ]);
  };

  // ✅ Navigate to About Screen
  const handleAbout = () => {
    navigation.navigate("About");
  };

  // ✅ Food Level Card Component
  const FoodCard = ({ emoji, title, percentage }) => (
    <View style={styles.foodCard}>
      <Text style={styles.foodEmoji}>{emoji}</Text>
      <Text style={styles.foodTitle}>{title}</Text>
      <View style={styles.batteryContainer}>
        <View style={[styles.batteryFill, { width: `${percentage}%` }]} />
      </View>
      <Text style={styles.foodPercentage}>{percentage}% Left</Text>
      {percentage <= 20 ? (
        <Text style={styles.lowWarning}>⚠️ Please Refill Soon!</Text>
      ) : null}
    </View>
  );

  return (
    <View style={styles.gradientBackground}>
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>🐾 StrayHaven</Text>

          <View style={styles.headerButtons}>
            <TouchableOpacity onPress={handleAbout} style={styles.aboutButton}>
              <Text style={styles.aboutText}>About Us</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Main */}
        <View style={styles.container}>
          <Text style={styles.title}>🐕🐈 Food Monitoring System</Text>

          <FoodCard emoji="🐶" title="Dog Food Level" percentage={dogFood} />
          <FoodCard emoji="🐱" title="Cat Food Level" percentage={catFood} />

          {/* Decorative Dog & Cat */}
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/616/616408.png",
            }}
            style={styles.dogImage}
          />
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/616/616430.png",
            }}
            style={styles.catImage}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  gradientBackground: {
    flex: 1,
    backgroundColor: "#AEEEEE", // fallback
    background: "linear-gradient(180deg, #AEEEEE 0%, #FFFFFF 100%)",
  },
  safeArea: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "#87CEEB",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 4,
  },
  headerTitle: { fontSize: 22, fontWeight: "bold", color: "white" },
  headerButtons: { flexDirection: "row", alignItems: "center", gap: 10 },
  aboutButton: {
    backgroundColor: "white",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  aboutText: { color: "#2c3e50", fontSize: 14, fontWeight: "bold" },
  logoutButton: {
    backgroundColor: "white",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  logoutText: { color: "#87CEEB", fontSize: 14, fontWeight: "bold" },
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    gap: 20,
  },
  title: { fontSize: 22, fontWeight: "bold", color: "#2c3e50", marginBottom: 10 },
  foodCard: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    width: "100%",
    shadowColor: "#87CEEB",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  },
  foodEmoji: { fontSize: 32, marginBottom: 10 },
  foodTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  batteryContainer: {
    width: "80%",
    height: 24,
    borderWidth: 2,
    borderColor: "#2c3e50",
    borderRadius: 6,
    overflow: "hidden",
    marginBottom: 8,
  },
  batteryFill: { height: "100%", backgroundColor: "#87CEEB" },
  foodPercentage: { fontSize: 16, fontWeight: "600", color: "#2c3e50" },
  lowWarning: { color: "red", fontWeight: "bold", marginTop: 5 },

  // 🐾 Decorative images
  dogImage: {
    position: "absolute",
    bottom: 10,
    left: 20,
    width: 90,
    height: 90,
    opacity: 0.8,
  },
  catImage: {
    position: "absolute",
    bottom: 10,
    right: 20,
    width: 90,
    height: 90,
    opacity: 0.8,
  },
});
