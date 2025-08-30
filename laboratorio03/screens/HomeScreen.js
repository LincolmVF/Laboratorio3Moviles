import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido al Laboratorio 3</Text>
      <Button title="Ir al Catálogo" onPress={() => navigation.navigate('Catálogo')} />
      <Button title="Ir al Carrito" onPress={() => navigation.navigate('Carrito')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, marginBottom: 20 }
});
