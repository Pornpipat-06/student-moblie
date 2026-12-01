import { StyleSheet, Text, View, TextInput } from "react-native";
import React, { useState } from "react";

function calculateTotal(price: number, quantity: number): number {
  return price * quantity;
}

export default function Calc() {
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  const isFilled = price.trim() !== "" && quantity.trim() !== "";

  const priceNumber = Number(price);
  const quantityNumber = Number(quantity);

  const isValid =
    isFilled &&
    Number.isFinite(priceNumber) &&
    Number.isFinite(quantityNumber) &&
    priceNumber >= 0 &&
    quantityNumber >= 0;

  const total = isValid ? calculateTotal(priceNumber, quantityNumber) : 0;

  const vat = total * 0.07;

  const grandTotal = total + vat;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>เครื่องคำนวณราคา</Text>
        <Text style={styles.subtitle}>Price Calculator</Text>

        <Text style={styles.label}>ราคาสินค้า (บาท)</Text>
        <TextInput
          style={styles.input}
          placeholder="เช่น 50"
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
        />

        <Text style={styles.label}>จำนวนสินค้า(ชิ้น)</Text>
        <TextInput
          style={styles.input}
          placeholder="เช่น 4"
          keyboardType="numeric"
          value={quantity}
          onChangeText={setQuantity}
        />

        {!isFilled ? (
          <Text style={styles.error}>กรุณากรอกราคาและจำนวน</Text>
        ) : !isValid ? (
          <Text style={styles.error}>กรุณากรอกข้อมูลเป็นตัวเลขที่ถูกต้อง</Text>
        ) : (
          <View style={styles.result}>
            <Text style={styles.resultTitle}>ผลการคำนวณ</Text>

            <Text style={styles.resultText}>
              ราคารวม: {total.toLocaleString("th-TH")} บาท
            </Text>

            <Text style={styles.resultText}>
              VAT 7%:{" "}
              {vat.toLocaleString("th-TH", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{" "}
              บาท
            </Text>

            <View style={styles.divider} />

            <Text style={styles.totalText}>
              รวมทั้งสิ้น:{" "}
              {grandTotal.toLocaleString("th-TH", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{" "}
              บาท
            </Text>
          </View>
        )}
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
    fontSize: 26,
    fontWeight: "bold",
    color: "#2563eb",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    color: "#64748b",
    textAlign: "center",
    marginBottom: 25,
  },

  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#334155",
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
    backgroundColor: "#ffffff",
  },

  error: {
    color: "#dc2626",
    fontSize: 16,
    textAlign: "center",
    marginTop: 10,
  },

  result: {
    backgroundColor: "#eff6ff",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },

  resultTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2563eb",
    marginBottom: 15,
  },

  resultText: {
    fontSize: 16,
    color: "#334155",
    marginBottom: 12,
  },

  divider: {
    borderBottomWidth: 1,
    borderBottomColor: "#cbd5e1",
    marginVertical: 10,
  },

  totalText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#16a34a",
  },
});
