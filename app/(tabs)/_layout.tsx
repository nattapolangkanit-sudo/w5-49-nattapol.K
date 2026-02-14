import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons"; 

export default function Layout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: "#FF6B6B", 
                tabBarInactiveTintColor: "#999", 
                tabBarStyle: {
                    height: 60,
                    paddingBottom: 8,
                },
            }}
        >
            <Tabs.Screen
                name="index" 
                options={{
                    title: "รายการขนม",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="home" size={size} color={color} />
                    ),
                }}
            />

            <Tabs.Screen
                name="add" 
                options={{
                    title: "เพิ่มขนม",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="add-circle" size={size} color={color} />
                    ),
                }}
            />
        </Tabs>
    );
}