import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { View, ActivityIndicator } from "react-native";
import { colors } from "@/theme";
import { useAuth } from "@/auth/AuthProvider";

import LoginScreen from "@/screens/LoginScreen";
import RegisterScreen from "@/screens/RegisterScreen";
import UnlockScreen from "@/screens/UnlockScreen";
import DashboardScreen from "@/screens/DashboardScreen";
import ScreenerScreen from "@/screens/ScreenerScreen";
import SignalsScreen from "@/screens/SignalsScreen";
import ChartScreen from "@/screens/ChartScreen";
import ReportsScreen from "@/screens/ReportsScreen";
import ActivityScreen from "@/screens/ActivityScreen";
import SettingsScreen from "@/screens/SettingsScreen";
import AdminScreen from "@/screens/AdminScreen";

const AuthStack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
const Tabs = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: { backgroundColor: colors.bgAlt, borderTopColor: colors.border, height: 62, paddingBottom: 8, paddingTop: 6 },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarIcon: ({ color, size }) => {
          const map: Record<string, keyof typeof Ionicons.glyphMap> = {
            Dashboard: "speedometer-outline",
            Screener: "search-outline",
            Signals: "flash-outline",
            Chart: "trending-up-outline",
            Reports: "bar-chart-outline",
          };
          return <Ionicons name={map[route.name] ?? "ellipse-outline"} size={size} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="Dashboard" component={DashboardScreen} />
      <Tabs.Screen name="Screener" component={ScreenerScreen} />
      <Tabs.Screen name="Signals" component={SignalsScreen} />
      <Tabs.Screen name="Chart" component={ChartScreen} />
      <Tabs.Screen name="Reports" component={ReportsScreen} />
    </Tabs.Navigator>
  );
}

function AppDrawer() {
  const { user } = useAuth();
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.bgAlt },
        headerTintColor: colors.text,
        drawerStyle: { backgroundColor: colors.bg },
        drawerActiveTintColor: colors.primary,
        drawerInactiveTintColor: colors.text,
        drawerActiveBackgroundColor: colors.primarySoft,
      }}
    >
      <Drawer.Screen name="Home" component={MainTabs} options={{ title: "Terminal", drawerIcon: (p) => <Ionicons name="home-outline" {...p} /> }} />
      <Drawer.Screen name="Activity" component={ActivityScreen} options={{ drawerIcon: (p) => <Ionicons name="pulse-outline" {...p} /> }} />
      <Drawer.Screen name="Settings" component={SettingsScreen} options={{ drawerIcon: (p) => <Ionicons name="settings-outline" {...p} /> }} />
      {user?.role === "admin" && (
        <Drawer.Screen name="Admin" component={AdminScreen} options={{ drawerIcon: (p) => <Ionicons name="shield-checkmark-outline" {...p} /> }} />
      )}
    </Drawer.Navigator>
  );
}

function AuthFlow() {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="Register" component={RegisterScreen} />
    </AuthStack.Navigator>
  );
}

export default function RootNavigator() {
  const { user, loading, locked } = useAuth();
  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.bg }}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }
  return (
    <NavigationContainer theme={{
      dark: true,
      colors: {
        primary: colors.primary, background: colors.bg, card: colors.bgAlt,
        text: colors.text, border: colors.border, notification: colors.accent,
      },
    }}>
      {locked ? <UnlockScreen /> : user ? <AppDrawer /> : <AuthFlow />}
    </NavigationContainer>
  );
}
