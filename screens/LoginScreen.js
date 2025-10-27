import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
  ScrollView,
  Animated,
} from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";  // adjust path if needed

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Cloud animations (your existing code)
  const cloud1 = useRef(new Animated.Value(0)).current;
  const cloud2 = useRef(new Animated.Value(0)).current;
  const cloud3 = useRef(new Animated.Value(0)).current;
  const cloud4 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animateCloud = (cloud, delay = 0, duration = 20000) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(cloud, { toValue: 1, duration, delay, useNativeDriver: true }),
          Animated.timing(cloud, { toValue: 0, duration: 0, useNativeDriver: true }),
        ])
      ).start();
    };

    animateCloud(cloud1);
    animateCloud(cloud2, 8000);
    animateCloud(cloud3, 4000, 25000);
    animateCloud(cloud4, 12000, 18000);
  }, []);

  // Cloud movement
  const translateX1 = cloud1.interpolate({ inputRange: [0, 1], outputRange: [-200, 400] });
  const translateX2 = cloud2.interpolate({ inputRange: [0, 1], outputRange: [-300, 500] });
  const translateX3 = cloud3.interpolate({ inputRange: [0, 1], outputRange: [-250, 450] });
  const translateX4 = cloud4.interpolate({ inputRange: [0, 1], outputRange: [-350, 600] });

  // Firebase Login
  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Missing Info", "Please enter email & password");
      return;
    }

    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setIsLoading(false);
      navigation.replace("Home"); // ✅ Go to Home after login
    } catch (error) {
      setIsLoading(false);
      Alert.alert("Login Failed", error.message);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Animated Clouds */}
      <Animated.View style={[styles.cloudIcon, { top: 60, transform: [{ translateX: translateX1 }] }]}>
        <FontAwesome5 name="cloud" size={60} color="white" />
      </Animated.View>
      <Animated.View style={[styles.cloudIcon, { top: 150, transform: [{ translateX: translateX2 }] }]}>
        <FontAwesome5 name="cloud" size={80} color="#f0f8ff" />
      </Animated.View>
      <Animated.View style={[styles.cloudIcon, { top: 250, transform: [{ translateX: translateX3 }] }]}>
        <FontAwesome5 name="cloud" size={70} color="#e6f2ff" />
      </Animated.View>
      <Animated.View style={[styles.cloudIcon, { top: 100, transform: [{ translateX: translateX4 }] }]}>
        <FontAwesome5 name="cloud" size={50} color="#ffffff" />
      </Animated.View>

      {/* Login Form */}
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.container}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
            <View style={styles.content}>
              {/* Header */}
              <View style={styles.header}>
                <View style={styles.logo}>
                  <FontAwesome5 name="dog" size={40} color="#87CEEB" />
                </View>
                <Text style={styles.title}>Welcome Back!</Text>
                <Text style={styles.subtitle}>Sign in to continue your journey</Text>
              </View>

              {/* Form */}
              <View style={styles.formContainer}>
                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Email Address</Text>
                  <TextInput
                    placeholder="Enter your email"
                    value={email}
                    onChangeText={setEmail}
                    style={styles.input}
                    placeholderTextColor="#87CEEB"
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Password</Text>
                  <TextInput
                    placeholder="Enter your password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    style={styles.input}
                    placeholderTextColor="#87CEEB"
                    autoCapitalize="none"
                  />
                </View>

                <TouchableOpacity style={styles.forgotPassword}>
                  <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.button, isLoading && styles.buttonDisabled]} onPress={handleLogin} disabled={isLoading}>
                  <Text style={styles.buttonText}>{isLoading ? "Signing In..." : "Sign In"}</Text>
                </TouchableOpacity>
              </View>

              {/* Footer */}
              <View style={styles.footer}>
                <Text style={styles.footerText}>
                  By continuing, you agree to our Terms of Service
                </Text>
              </View>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// styles (your existing ones)
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#87CEEB' },
  container: { flex: 1 },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 40,
    justifyContent: 'space-between',
  },
  header: { alignItems: 'center', marginTop: 20 },
  logo: {
    width: 80, height: 80, backgroundColor: 'white', borderRadius: 40,
    justifyContent: 'center', alignItems: 'center', marginBottom: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1, shadowRadius: 12, elevation: 5,
  },
  title: { fontSize: 32, fontWeight: 'bold', color: 'white', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 16, color: 'white', opacity: 0.9, textAlign: 'center' },
  formContainer: {
    backgroundColor: 'white', padding: 24, borderRadius: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1, shadowRadius: 16, elevation: 8,
  },
  inputContainer: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#4682B4', marginBottom: 8 },
  input: {
    width: '100%', backgroundColor: '#F0F8FF', padding: 16, borderRadius: 12,
    fontSize: 16, color: '#2F4F4F', borderWidth: 2, borderColor: '#87CEEB',
  },
  forgotPassword: { alignSelf: 'flex-end', marginBottom: 24 },
  forgotPasswordText: { color: '#4682B4', fontSize: 14, fontWeight: '600' },
  button: {
    backgroundColor: '#87CEEB', padding: 16, borderRadius: 12,
    alignItems: 'center', marginBottom: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2, shadowRadius: 8, elevation: 4,
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  footer: { alignItems: 'center', marginTop: 20 },
  footerText: { color: 'white', fontSize: 12, opacity: 0.8, textAlign: 'center' },
  cloudIcon: { position: 'absolute', opacity: 0.7 },
});
