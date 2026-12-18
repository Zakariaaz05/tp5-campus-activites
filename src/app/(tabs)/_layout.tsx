import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#0b3d91",
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Accueil" }} />
      <Tabs.Screen name="activites" options={{ title: "Activités" }} />
      <Tabs.Screen name="infos" options={{ title: "Infos" }} />
    </Tabs>
  );
}