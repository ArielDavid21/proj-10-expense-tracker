import { useState, useEffect } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ExpenseTracker() {
  const [expense, setExpense] = useState("");
  const [expenses, setExpenses] = useState<string[]>([]);

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    const data = await AsyncStorage.getItem("expenses");
    if (data) setExpenses(JSON.parse(data));
  };

  const addExpense = async () => {
    if (!expense) return;
    const newList = [...expenses, expense];
    setExpenses(newList);
    await AsyncStorage.setItem("expenses", JSON.stringify(newList));
    setExpense("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💰 Expense Tracker</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter expense"
        value={expense}
        onChangeText={setExpense}
      />
      <Button title="Add" onPress={addExpense} />
      <FlatList
        data={expenses}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Text style={styles.item}>• {item}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 22, textAlign: "center", marginBottom: 15 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10 },
  item: { padding: 8, fontSize: 16 },
});
