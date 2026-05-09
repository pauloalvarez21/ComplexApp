import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { parseComplex } from '../core/parser';

export default function HomeScreen() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<string | null>(null);

  const handleCalculate = () => {
    try {
      const complexNum = parseComplex(input);
      setResult(complexNum.toString());
    } catch (error: any) {
      Alert.alert('Error', error.message);
      setResult(null);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Introduce un número complejo:</Text>
      <Text style={styles.hint}>(Ej: 3+4i, 5∠45deg, 2e^i*pi/3)</Text>
      
      <TextInput
        style={styles.input}
        value={input}
        onChangeText={setInput}
        placeholder="a+bi / r∠θ"
        placeholderTextColor="#999"
      />

      <TouchableOpacity style={styles.button} onPress={handleCalculate}>
        <Text style={styles.buttonText}>Parsear y Mostrar</Text>
      </TouchableOpacity>

      {result && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>Resultado Rectangular:</Text>
          <Text style={styles.resultText}>{result}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5', justifyContent: 'center' },
  label: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  hint: { fontSize: 12, color: '#666', marginBottom: 15 },
  input: { 
    backgroundColor: '#fff', 
    padding: 15, 
    borderRadius: 8, 
    borderWidth: 1, 
    borderColor: '#ddd', 
    fontSize: 18,
    marginBottom: 20 
  },
  button: { backgroundColor: '#6200ee', padding: 15, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  resultContainer: { marginTop: 30, padding: 20, backgroundColor: '#e1bee7', borderRadius: 8 },
  resultTitle: { fontSize: 14, color: '#4a148c' },
  resultText: { fontSize: 24, fontWeight: 'bold', color: '#4a148c', marginTop: 5 }
});