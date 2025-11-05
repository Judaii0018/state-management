// screens/HomeScreen.js
import React, { useContext } from "react";
import { View, Text, Button } from "react-native";
import { AppContext } from "../state/AppContext";

export default function HomeScreen({ navigation }) {
  const { user, login, logout, theme, toggleTheme } = useContext(AppContext);

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Theme: {theme}</Text>
      <Button title="Toggle Theme" onPress={toggleTheme} />

      {user ? (
        <>
          <Text>Welcome, {user.name || user}</Text>
          <Button title="Logout" onPress={logout} />
        </>
      ) : (
        <Button title="Login as Jude" onPress={() => login({ name: "Jude", email: "jude@example.com" })} />
      )}
    </View>
  );
}
