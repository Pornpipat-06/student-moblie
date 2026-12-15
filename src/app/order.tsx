// src/app/order.tsx
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View, Pressable } from "react-native";

export default function Order() {
  const [priceText, setPriceText] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);

  const trimmedPrice = priceText.trim();
  const unitPrice = Number(trimmedPrice);
  const isValidPrice =
    trimmedPrice.length > 0 && Number.isFinite(unitPrice) && unitPrice >= 0;

  const subtotal = isValidPrice ? unitPrice * quantity : 0;
  const discount = isValidPrice ? (subtotal >= 200 ? subtotal * 0.1 : 0) : 0;
  const netTotal = isValidPrice ? subtotal - discount : 0;

  const decreaseQty = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const increaseQty = () => {
    setQuantity((prev) => prev + 1);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>คิดเงิน</Text>

        <Text style={styles.label}>ราคาต่อชิ้น (บาท)</Text>
        <TextInput
          style={styles.input}
          value={priceText}
          onChangeText={setPriceText}
          placeholder="กรุณากรอกราคาสินค้า"
          keyboardType="decimal-pad"
        />

        <Text style={styles.label}>จำนวน</Text>
        <View style={styles.qtyRow}>
          <Pressable
            style={[styles.qtyButton, quantity <= 1 && styles.disabledButton]}
            onPress={decreaseQty}
            disabled={quantity <= 1}
          >
            <Text style={styles.qtyButtonText}>−</Text>
          </Pressable>

          <Text style={styles.qtyText}>{quantity}</Text>

          <Pressable style={styles.qtyButton} onPress={increaseQty}>
            <Text style={styles.qtyButtonText}>+</Text>
          </Pressable>
        </View>

        <View style={styles.summaryBox}>
          {!isValidPrice ? (
            <Text style={styles.warningText}>กรุณากรอกราคาสินค้า</Text>
          ) : (
            <>
              <View style={styles.row}>
                <Text style={styles.summaryLabel}>ยอดรวม</Text>
                <Text style={styles.summaryValue}>{subtotal.toFixed(2)} บาท</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.summaryLabel}>ส่วนลด</Text>
                <Text style={styles.discountValue}>-{discount.toFixed(2)} บาท</Text>
              </View>
              <View style={[styles.row, styles.totalRow]}>
                <Text style={styles.totalLabel}>ยอดสุทธิ</Text>
                <Text style={styles.totalValue}>{netTotal.toFixed(2)} บาท</Text>
              </View>
            </>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#f1f5f9",
    padding: 20,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 15,
    padding: 22,
    elevation: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1e293b",
    textAlign: "center",
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    padding: 12,
    fontSize: 18,
    backgroundColor: "#f8fafc",
    marginBottom: 18,
  },
  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
    marginBottom: 22,
  },
  qtyButton: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: "#2563eb",
    alignItems: "center",
    justifyContent: "center",
  },
  disabledButton: {
    backgroundColor: "#94a3b8",
  },
  qtyButtonText: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "bold",
    lineHeight: 26,
  },
  qtyText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0f172a",
    minWidth: 32,
    textAlign: "center",
  },
  summaryBox: {
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    paddingTop: 16,
  },
  warningText: {
    color: "#dc2626",
    fontSize: 17,
    fontWeight: "bold",
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 15,
    color: "#475569",
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0f172a",
  },
  discountValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#16a34a",
  },
  totalRow: {
    marginTop: 6,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0f172a",
  },
  totalValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2563eb",
  },
});