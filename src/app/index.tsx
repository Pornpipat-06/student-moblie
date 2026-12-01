import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Link } from "expo-router";

export default function index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Example this days</Text>
      <Link href="/hello" style={styles.link}>
        1. Hello Native
      </Link>
      <Link href="/counter" style={styles.link}>
        2. Counter (useState)
      </Link>
      <Link href="/greet" style={styles.link}>
        3. Greet (TextInput)
      </Link>
      <Link href="/list" style={styles.link}>
        4. Student List (Flatlist)
      </Link>
      <Link href="/students" style={styles.link}>
        5. Students จาก API
      </Link>
      <Link href="/profile" style={styles.link}>
        6. Profile
      </Link>
      <Link href="/calc" style={styles.link}>
        7.Calculator
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBlock: 4,
  },
  link: {
    backgroundColor: "#2563eb",
    color: "#fff",
    fontSize: 18,
    padding: 16,
    borderRadius: 12,
  },
});
