import React, { useContext, useState } from "react";
import { View, Text, Pressable, StyleSheet, TextInput } from "react-native";
import { AppContext } from "../../AppContext";

export default function HomeScreen() {
  const { user, login, logout, theme, toggleTheme } = useContext(AppContext);
  const [username, setUsername] = useState("");
  const isLight = theme === "light";

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isLight ? "#fff" : "#222" },
      ]}
    >
      {/* Toggle Theme Button (Top Right) */}
      <Pressable
        style={[
          styles.toggleButton,
          { backgroundColor: isLight ? "#333" : "#ccc" },
        ]}
        onPress={toggleTheme}
      >
        <Text
          style={[styles.toggleText, { color: isLight ? "#fff" : "#000" }]}
        >
          ☀ / 🌙
        </Text>
      </Pressable>

      {/* Logged In View */}
      {user ? (
        <View style={styles.centerBox}>
          <Text style={[styles.text, { color: isLight ? "#000" : "#fff" }]}>
            Welcome, {user}!
          </Text>
          <Pressable
            style={[styles.button, { backgroundColor: "#e74c3c" }]}
            onPress={logout}
          >
            <Text style={styles.buttonText}>Logout</Text>
          </Pressable>
        </View>
      ) : (
        // Login Page
        <View style={styles.loginBox}>
          <Text style={[styles.title, { color: isLight ? "#000" : "#fff" }]}>
            Login
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: isLight ? "#f1f1f1" : "#333",
                color: isLight ? "#000" : "#fff",
              },
            ]}
            placeholder="Enter username"
            placeholderTextColor={isLight ? "#888" : "#aaa"}
            value={username}
            onChangeText={setUsername}
          />
          <Pressable
            style={[styles.button, { backgroundColor: "#2ecc71" }]}
            onPress={() => {
              if (username.trim()) login(username);
            }}
          >
            <Text style={styles.buttonText}>Login</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  toggleButton: {
    position: "absolute",
    top: 40,
    right: 20,
    padding: 10,
    borderRadius: 20,
  },
  toggleText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  centerBox: {
    alignItems: "center",
  },
  loginBox: {
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  text: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 10,
  },
  input: {
    width: "80%",
    height: 45,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
