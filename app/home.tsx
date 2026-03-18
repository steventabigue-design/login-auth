import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Animated,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";
import {
  BarChart2,
  FolderOpen,
  MessageSquare,
  Settings,
  LogOut,
  Activity,
  CheckCircle2,
  Clock,
} from "lucide-react-native";

const QUICK_ACTIONS = [
  { icon: BarChart2, label: "ANALYTICS" },
  { icon: FolderOpen, label: "FILES" },
  { icon: MessageSquare, label: "MESSAGES" },
  { icon: Settings, label: "SETTINGS" },
];

const STATS = [
  { label: "PROJECTS", value: "12" },
  { label: "TASKS", value: "38" },
  { label: "STATUS", value: "94%" },
];

const ACTIVITIES = [
  { icon: CheckCircle2, text: "Verification complete" },
  { icon: Activity, text: "System logs updated" },
  { icon: Clock, text: "Session initiated" },
];

export default function HomeScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  const user = auth.currentUser;
  const displayName = user?.displayName ?? user?.email?.split("@")[0] ?? "User";

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/login");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animated.View style={[styles.header, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <View>
            <Text style={styles.greeting}>ACCESS GRANTED</Text>
            <Text style={styles.username}>{displayName}</Text>
          </View>
          <View style={styles.statusBadge}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>ACTIVE</Text>
          </View>
        </Animated.View>

        {/* Hero Overview */}
        <Animated.View style={[styles.heroCard, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <View style={styles.heroHeader}>
            <Text style={styles.heroLabel}>CORE METRICS</Text>
            <Text style={styles.heroTitle}>Overview</Text>
          </View>
          
          <View style={styles.statsRow}>
            {STATS.map((stat, i) => (
              <View key={i} style={styles.statItem}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Quick Actions Grid */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <Text style={styles.sectionTitle}>COMMANDS</Text>
          <View style={styles.actionsGrid}>
            {QUICK_ACTIONS.map((action, i) => {
              const Icon = action.icon;
              return (
                <Pressable key={i} style={styles.actionCard}>
                  <Icon size={20} color="#fff" strokeWidth={1.5} />
                  <Text style={styles.actionLabel}>{action.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </Animated.View>

        {/* Activity Feed */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <Text style={styles.sectionTitle}>SYSTEM LOGS</Text>
          <View style={styles.activityContainer}>
            {ACTIVITIES.map((item, i) => {
              const Icon = item.icon;
              return (
                <View key={i} style={[styles.activityItem, i !== ACTIVITIES.length - 1 && styles.activityBorder]}>
                  <Icon size={14} color="#444" strokeWidth={2} />
                  <Text style={styles.activityText}>{item.text.toUpperCase()}</Text>
                </View>
              );
            })}
          </View>
        </Animated.View>

        {/* Logout Action */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <Pressable style={styles.logoutButton} onPress={handleLogout}>
            <LogOut size={16} color="#444" strokeWidth={2} />
            <Text style={styles.logoutText}>TERMINATE SESSION</Text>
          </Pressable>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  scrollContent: {
    padding: 32,
    paddingTop: 20,
    gap: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  greeting: {
    color: "#444",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 2,
    marginBottom: 4,
  },
  username: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -1,
    textTransform: "capitalize",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0a0a0a",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: "#1a1a1a",
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#fff",
    marginRight: 8,
  },
  statusText: {
    color: "#fff",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
  },
  heroCard: {
    backgroundColor: "#0a0a0a",
    borderRadius: 4,
    padding: 32,
    borderWidth: 1,
    borderColor: "#1a1a1a",
  },
  heroHeader: {
    marginBottom: 32,
  },
  heroLabel: {
    color: "#444",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 2,
    marginBottom: 4,
  },
  heroTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "800",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#1a1a1a",
    paddingTop: 24,
  },
  statItem: {
    alignItems: "flex-start",
  },
  statValue: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
  },
  statLabel: {
    color: "#444",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1,
    marginTop: 4,
  },
  sectionTitle: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 2,
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  actionCard: {
    backgroundColor: "#000",
    borderRadius: 2,
    borderWidth: 1,
    borderColor: "#1a1a1a",
    padding: 20,
    width: "48%",
    aspectRatio: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  actionLabel: {
    color: "#fff",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },
  activityContainer: {
    backgroundColor: "#0a0a0a",
    borderRadius: 2,
    borderWidth: 1,
    borderColor: "#1a1a1a",
    paddingHorizontal: 20,
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    gap: 12,
  },
  activityBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#1a1a1a",
  },
  activityText: {
    color: "#444",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
  },
  logoutButton: {
    paddingVertical: 20,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: "#1a1a1a",
  },
  logoutText: {
    color: "#444",
    fontWeight: "900",
    fontSize: 11,
    letterSpacing: 1.5,
  },
});