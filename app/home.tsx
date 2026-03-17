import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Animated,
  ScrollView,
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
  { icon: BarChart2, label: "Analytics" },
  { icon: FolderOpen, label: "Files" },
  { icon: MessageSquare, label: "Messages" },
  { icon: Settings, label: "Settings" },
];

const STATS = [
  { label: "Projects", value: "12" },
  { label: "Tasks", value: "38" },
  { label: "Done", value: "94%" },
];

const ACTIVITIES = [
  { icon: CheckCircle2, text: "Logged in successfully" },
  { icon: Activity, text: "Profile updated" },
  { icon: Clock, text: "New session started" },
];

export default function HomeScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  const user = auth.currentUser;
  const displayName =
    user?.displayName ?? user?.email?.split("@")[0] ?? "User";

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/login");
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <Animated.View
        style={[
          styles.header,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <View>
          <Text style={styles.greeting}>Good morning</Text>
          <Text style={styles.username}>{displayName}</Text>
        </View>
        <Pressable style={styles.avatarCircle}>
          <Text style={styles.avatarText}>
            {displayName.charAt(0).toUpperCase()}
          </Text>
        </Pressable>
      </Animated.View>

      {/* Hero Card */}
      <Animated.View
        style={[
          styles.heroCard,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <Text style={styles.heroLabel}>OVERVIEW</Text>
        <Text style={styles.heroTitle}>Your Dashboard</Text>
        <Text style={styles.heroSub}>
          Everything you need, right at your fingertips.
        </Text>

        <View style={styles.statsRow}>
          {STATS.map((stat, i) => (
            <View key={i} style={styles.statItem}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>
      </Animated.View>

      {/* Quick Actions */}
      <Animated.View style={{ opacity: fadeAnim }}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          {QUICK_ACTIONS.map((action, i) => {
            const Icon = action.icon;
            return (
              <Pressable key={i} style={styles.actionCard}>
                <Icon size={24} color="#22c55e" strokeWidth={1.8} />
                <Text style={styles.actionLabel}>{action.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </Animated.View>

      {/* Recent Activity */}
      <Animated.View style={{ opacity: fadeAnim }}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <View style={styles.activityCard}>
          {ACTIVITIES.map((item, i) => {
            const Icon = item.icon;
            return (
              <View
                key={i}
                style={[
                  styles.activityItem,
                  i !== ACTIVITIES.length - 1 && styles.activityBorder,
                ]}
              >
                <Icon size={16} color="#22c55e" strokeWidth={2} />
                <Text style={styles.activityText}>{item.text}</Text>
              </View>
            );
          })}
        </View>
      </Animated.View>

      {/* Logout */}
      <Animated.View style={{ opacity: fadeAnim }}>
        <Pressable style={styles.logoutButton} onPress={handleLogout}>
          <LogOut size={18} color="#ef4444" strokeWidth={2} />
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#020617",
  },
  scrollContent: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 48,
    gap: 24,
  },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greeting: {
    color: "#94a3b8",
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 2,
  },
  username: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    textTransform: "capitalize",
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#22c55e",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#03120a",
    fontWeight: "800",
    fontSize: 18,
  },

  // Hero Card
  heroCard: {
    backgroundColor: "#0f172a",
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: "#1e293b",
  },
  heroLabel: {
    color: "#22c55e",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 8,
  },
  heroTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 6,
  },
  heroSub: {
    color: "#64748b",
    fontSize: 14,
    marginBottom: 24,
    lineHeight: 20,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statValue: {
    color: "#22c55e",
    fontSize: 22,
    fontWeight: "800",
  },
  statLabel: {
    color: "#64748b",
    fontSize: 12,
    marginTop: 2,
  },

  // Section
  sectionTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },

  // Quick Actions
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  actionCard: {
    backgroundColor: "#0f172a",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#1e293b",
    padding: 18,
    alignItems: "center",
    width: "47%",
    gap: 8,
  },
  actionLabel: {
    color: "#cbd5e1",
    fontSize: 13,
    fontWeight: "600",
  },

  // Activity
  activityCard: {
    backgroundColor: "#0f172a",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#1e293b",
    padding: 16,
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    gap: 12,
  },
  activityBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#1e293b",
  },
  activityText: {
    color: "#94a3b8",
    fontSize: 14,
  },

  // Logout
  logoutButton: {
    borderWidth: 1,
    borderColor: "#ef4444",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginTop: 8,
  },
  logoutText: {
    color: "#ef4444",
    fontWeight: "700",
    fontSize: 15,
  },
});