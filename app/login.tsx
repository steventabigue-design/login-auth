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
  KeyboardAvoidingView,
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
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <Modal transparent visible={loading} animationType="fade">
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingBox}>
            <ActivityIndicator size="small" color="#fff" />
            <Text style={styles.loadingText}>Authenticating...</Text>
          </View>
        </View>
      </Modal>

      <View style={styles.inner}>
        <View style={styles.header}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to your account</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>EMAIL ADDRESS</Text>
          <TextInput
            style={styles.input}
            placeholder="name@domain.com"
            placeholderTextColor="#333"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <View style={styles.spacer} />

          <Text style={styles.label}>PASSWORD</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor="#333"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <Pressable 
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]} 
            onPress={handleLogin} 
            disabled={loading}
          >
            <Text style={styles.buttonText}>Sign In</Text>
          </Pressable>

          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.divider} />
          </View>

          <Pressable
            style={({ pressed }) => [styles.googleButton, pressed && styles.googlePressed]}
            onPress={handleGoogleLogin}
            disabled={!request || loading}
          >
            <Text style={styles.googleButtonText}>Continue with Google</Text>
          </Pressable>

          <Pressable 
            onPress={() => router.push("/register")} 
            disabled={loading}
            style={styles.linkContainer}
          >
            <Text style={styles.link}>No account? <Text style={styles.linkBold}>Register</Text></Text>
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
  spacer: {
    height: 32,
  },
  button: {
    backgroundColor: "#fff",
    paddingVertical: 18,
    borderRadius: 2,
    alignItems: "center",
    marginTop: 40,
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
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#1a1a1a",
  },
  dividerText: {
    color: "#333",
    paddingHorizontal: 16,
    fontSize: 10,
    fontWeight: "800",
  },
  googleButton: {
    borderWidth: 1,
    borderColor: "#1a1a1a",
    paddingVertical: 16,
    borderRadius: 2,
    alignItems: "center",
  },
  googlePressed: {
    backgroundColor: "#0a0a0a",
  },
  googleButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 13,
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
  loadingOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.8)",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingBox: {
    alignItems: "center",
  },
  loadingText: {
    color: "#fff",
    marginTop: 16,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
});