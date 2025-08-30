import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import ProductCard from '../components/ProductCard';

const products = [
  { id: '1', name: 'Producto A', price: 10 },
  { id: '2', name: 'Producto B', price: 20 },
  { id: '3', name: 'Producto C', price: 30 },
  { id: '4', name: 'Producto D', price: 40 },
];

export default function CatalogoScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2} 
        renderItem={({ item }) => (
          <ProductCard name={item.name} price={item.price} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#f2f2f2' },
});
