// src/app/shop.tsx
import React from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";
import { Link } from "expo-router";

export default function Shop() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>ร้านสวัสดิการ IT</Text>

        <Text style={styles.info}>เปิดทุกวันจันทร์-ศุกร์ 08.00 - 16.00 น.</Text>
        <Text style={styles.info}>ผู้ดูแล : นายพรพิพัฒน์ อินทรภิรมย์</Text>
        <Text style={styles.info}>รหัสนักศึกษา : 68319010006</Text>

        <View style={styles.buttonRow}>
          <Link href="/products" asChild>
            <Pressable style={styles.button}>
              <Text style={styles.buttonText}>ดูสินค้า</Text>
            </Pressable>
          </Link>

          <Link href="/order" asChild>
            <Pressable
              style={StyleSheet.flatten([
                styles.button
              ])}
            >
              <Text style={styles.buttonText}>คิดเงิน</Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f1f5f9",
    padding: 20,
  },
  card: {
    width: "100%",
    backgroundColor: "#ffffff",
    padding: 25,
    borderRadius: 15,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2563eb",
    textAlign: "center",
    marginBottom: 20,
  },
  info: {
    fontSize: 17,
    color: "#475569",
    marginBottom: 10,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 24,
  },
  button: {
    flex: 1,
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  secondaryButton: {
    backgroundColor: "#0f766e",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
