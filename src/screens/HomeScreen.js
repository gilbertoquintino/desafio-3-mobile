import React, { useState, useCallback } from 'react';
import { View, FlatList, StyleSheet, Button, ActivityIndicator, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

const HomeScreen = ({ navigation }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const response = await api.get('/products');
            setProducts(response.data);
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Could not fetch products');
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchProducts();
        }, [])
    );

    const handleDelete = async (id) => {
        Alert.alert('Confirm', 'Are you sure you want to delete this product?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    try {
                        await api.delete(`/products/${id}`);
                        fetchProducts();
                    } catch (error) {
                        console.error(error);
                        Alert.alert('Error', 'Could not delete product');
                    }
                },
            },
        ]);
    };

    return (
        <View style={styles.container}>
            <Button
                title="Add New Product"
                onPress={() => navigation.navigate('Form')}
            />
            {loading ? (
                <ActivityIndicator size="large" style={styles.loader} />
            ) : (
                <FlatList
                    data={products}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <ProductCard
                            product={item}
                            onPress={() => navigation.navigate('Form', { product: item })}
                            onDelete={() => handleDelete(item.id)}
                        />
                    )}
                    contentContainerStyle={styles.list}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f5f5f5',
    },
    loader: {
        marginTop: 20,
    },
    list: {
        marginTop: 16,
    },
});

export default HomeScreen;
