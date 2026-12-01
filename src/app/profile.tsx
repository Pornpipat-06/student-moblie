
import { StyleSheet, Text, View, Pressable } from "react-native";
import React from "react";

export default function Profile() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>My Profile</Text>

        <Text style={styles.name}>ชื่อ-นามสกุล: นายพรพิพัฒน์ อินทรภิรมย์</Text>
        <Text style={styles.info}>รหัสนักศึกษา: 68319010006</Text>
        <Text style={styles.info}>สาขาวิชา: เทคโนโลยีสารสนเทศ</Text>

        <Text style={styles.heading}>ความสามารถ</Text>

        <Text style={styles.skill}>• เล่นกีฬา</Text>
        <Text style={styles.skill}>• ร้องเพลง</Text>
        <Text style={styles.skill}>• แสดงซีรีส์</Text>

        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>ติดต่อ</Text>
        </Pressable>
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
    marginBottom: 25,
  },

  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1e293b",
    marginBottom: 12,
  },

  info: {
    fontSize: 17,
    color: "#475569",
    marginBottom: 10,
  },

  heading: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2563eb",
    marginTop: 20,
    marginBottom: 12,
  },

  skill: {
    fontSize: 17,
    color: "#475569",
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 25,
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
