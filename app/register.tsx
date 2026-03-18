import { useRouter } from "expo-router";
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";

export default function RegisterScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isFocused, setIsFocused] = useState<string | null>(null);

  const handleRegister = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      Alert.alert("Success", "Account created successfully");
      router.replace("/home");
    } catch (error: any) {
      Alert.alert("Register Error", error.message);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.inner}>
        <View style={styles.header}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Register your credentials to begin</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>EMAIL ADDRESS</Text>
          <TextInput
            style={[
              styles.input,
              isFocused === 'email' && styles.inputActive
            ]}
            placeholder="name@domain.com"
            placeholderTextColor="#333"
            keyboardType="email-address"
            autoCapitalize="none"
            onFocus={() => setIsFocused('email')}
            onBlur={() => setIsFocused(null)}
            value={email}
            onChangeText={setEmail}
          />

          <View style={styles.spacer} />

          <Text style={styles.label}>PASSWORD</Text>
          <TextInput
            style={[
              styles.input,
              isFocused === 'password' && styles.inputActive
            ]}
            placeholder="••••••••"
            placeholderTextColor="#333"
            secureTextEntry
            onFocus={() => setIsFocused('password')}
            onBlur={() => setIsFocused(null)}
            value={password}
            onChangeText={setPassword}
          />

          <Pressable 
            style={({ pressed }) => [
              styles.button, 
              pressed && styles.buttonPressed
            ]} 
            onPress={handleRegister}
          >
            <Text style={styles.buttonText}>Register</Text>
          </Pressable>

          <Pressable 
            onPress={() => router.push("/login")}
            style={styles.linkContainer}
          >
            <Text style={styles.link}>
              Already have an account? <Text style={styles.linkBold}>Login</Text>
            </Text>
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  inner: {
    flex: 1,
    justifyContent: "center",
    padding: 32,
  },
  header: {
    marginBottom: 48,
  },
  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -1.5,
  },
  subtitle: {
    color: "#444",
    fontSize: 15,
    marginTop: 4,
  },
  form: {
    width: "100%",
  },
  label: {
    color: "#fff",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 2,
    marginBottom: 4,
  },
  input: {
    borderBottomWidth: 1,
    borderColor: "#1a1a1a",
    color: "#fff",
    fontSize: 16,
    paddingVertical: 12,
  },
  inputActive: {
    borderColor: "#fff",
  },
  spacer: {
    height: 32,
  },
  button: {
    backgroundColor: "#fff",
    paddingVertical: 18,
    borderRadius: 2,
    alignItems: "center",
    marginTop: 48,
  },
  buttonPressed: {
    backgroundColor: "#ccc",
  },
  buttonText: {
    color: "#000",
    fontWeight: "900",
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 2,
  },
  linkContainer: {
    marginTop: 32,
    alignItems: "center",
  },
  link: {
    color: "#444",
    fontSize: 13,
  },
  linkBold: {
    color: "#fff",
    fontWeight: "700",
  },
});