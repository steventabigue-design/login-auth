import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Modal,
  Platform,
} from "react-native";
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithCredential,
  signInWithPopup,
} from "firebase/auth";
import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";
import * as AuthSession from "expo-auth-session";
import { auth } from "../firebaseConfig";

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const redirectUri = AuthSession.makeRedirectUri({
    preferLocalhost: true,
  });

  const [request, response, promptAsync] = Google.useAuthRequest({
    webClientId:
      "646475373870-lmkglqh0ncqupogvreqhj8qkjue4jtf8.apps.googleusercontent.com",
    redirectUri,
  });

  // Native only: handle the auth session response
  useEffect(() => {
    if (Platform.OS === "web") return;

    const signInWithGoogleUser = async () => {
      if (response?.type !== "success") return;

      setLoading(true);

      try {
        const idToken =
          response.authentication?.idToken ??
          response.params?.id_token ??
          null;

        const accessToken =
          response.authentication?.accessToken ??
          response.params?.access_token ??
          null;

        if (!idToken) {
          throw new Error("idToken is required for Firebase Google Sign-In.");
        }

        const credential = GoogleAuthProvider.credential(idToken, accessToken);
        await signInWithCredential(auth, credential);
        router.replace("/home");
      } catch (error: any) {
        Alert.alert("Google Login Error", error.message);
      } finally {
        setLoading(false);
      }
    };

    signInWithGoogleUser();
  }, [response, router]);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Login Error", "Please enter email and password.");
      return;
    }

    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace("/home");
    } catch (error: any) {
      Alert.alert("Login Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);

      if (Platform.OS === "web") {
        // Use Firebase's built-in popup on web — avoids COOP errors
        const provider = new GoogleAuthProvider();
        await signInWithPopup(auth, provider);
        router.replace("/home");
      } else {
        await promptAsync();
      }
    } catch (error: any) {
      Alert.alert("Google Login Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Modal transparent visible={loading} animationType="fade">
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#22c55e" />
            <Text style={styles.loadingText}>Logging in...</Text>
          </View>
        </View>
      </Modal>

      <Text style={styles.title}>Login</Text>
      <Text style={styles.subtitle}>Sign in to continue</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#94a3b8"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#94a3b8"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Pressable style={styles.button} onPress={handleLogin} disabled={loading}>
        <Text style={styles.buttonText}>Login</Text>
      </Pressable>

      <Pressable
        style={styles.googleButton}
        onPress={handleGoogleLogin}
        disabled={!request || loading}
      >
        <Text style={styles.googleButtonText}>Continue with Google</Text>
      </Pressable>

      <Pressable onPress={() => router.push("/register")} disabled={loading}>
        <Text style={styles.link}>No account? Register</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    color: "#94a3b8",
    fontSize: 16,
    marginBottom: 24,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#334155",
    color: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#22c55e",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: {
    color: "#03120a",
    fontWeight: "700",
    fontSize: 16,
  },
  googleButton: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },
  googleButtonText: {
    color: "#111827",
    fontWeight: "700",
    fontSize: 16,
  },
  link: {
    color: "#22c55e",
    textAlign: "center",
    marginTop: 18,
    fontWeight: "600",
  },
  loadingOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingBox: {
    backgroundColor: "#111827",
    paddingVertical: 24,
    paddingHorizontal: 30,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#334155",
  },
  loadingText: {
    color: "#fff",
    marginTop: 12,
    fontSize: 16,
    fontWeight: "600",
  },
});