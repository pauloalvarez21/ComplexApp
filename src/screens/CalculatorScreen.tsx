// src/ui/screens/CalculatorScreen.tsx (ejemplo de uso)
import { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import { parseComplex } from '../core/parser';
import { Complex } from '../core/complex';

const CalculatorScreen  = () => {
  const [input1, setInput1] = useState('3+4i');
  const [input2, setInput2] = useState('1-2i');
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleCalculate = () => {
    setError('');
    try {
      const z1 = parseComplex(input1);
      const z2 = parseComplex(input2);
      const sum = z1.add(z2);
      setResult(`Suma: ${sum.toString()}`);
    } catch (e: any) {
      setError(e.message);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="z₁ (ej: 3+4i, 5∠60)"
        value={input1}
        onChangeText={setInput1}
        style={styles.input}
        autoCapitalize="none"
      />
      <TextInput
        placeholder="z₂ (ej: 1-2i, 2e^(i*pi/3))"
        value={input2}
        onChangeText={setInput2}
        style={styles.input}
        autoCapitalize="none"
      />
      <Button title="Calcular" onPress={handleCalculate} />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {result ? <Text style={styles.result}>{result}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 12, marginBottom: 12, borderRadius: 8, fontSize: 16 },
  result: { marginTop: 16, fontSize: 18, fontWeight: '600', textAlign: 'center', color: '#2ecc71' },
  error: { marginTop: 8, color: '#e74c3c', textAlign: 'center' }
});

export default CalculatorScreen;