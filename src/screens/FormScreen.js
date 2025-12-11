import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ScrollView } from 'react-native';
import api from '../services/api';

const FormScreen = ({ route, navigation }) => {
    const product = route.params?.product;
    const isEditing = !!product;

    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [quantity, setQuantity] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isEditing) {
            setName(product.name);
            setPrice(product.price.toString());
            setQuantity(product.quantity.toString());
            setDescription(product.description || '');
        }
    }, [isEditing, product]);

    const handleSubmit = async () => {
        if (!name || !price || !quantity) {
            Alert.alert('Error', 'Please fill in all required fields');
            return;
        }

        setLoading(true);
        try {
            const data = {
                name,
                price: parseFloat(price),
                quantity: parseInt(quantity),
                description,
            };

            if (isEditing) {
                await api.put(`/products/${product.id}`, data);
                Alert.alert('Success', 'Product updated successfully');
            } else {
                await api.post('/products', data);
                Alert.alert('Success', 'Product created successfully');
            }
            navigation.goBack();
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Could not save product');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.label}>Name *</Text>
            <TextInput style={styles.input} value={name} onChangeText={setName} />

            <Text style={styles.label}>Price *</Text>
            <TextInput
                style={styles.input}
                value={price}
                onChangeText={setPrice}
                keyboardType="numeric"
            />

            <Text style={styles.label}>Quantity *</Text>
            <TextInput
                style={styles.input}
                value={quantity}
                onChangeText={setQuantity}
                keyboardType="numeric"
            />

            <Text style={styles.label}>Description</Text>
            <TextInput
                style={[styles.input, styles.textArea]}
                value={description}
                onChangeText={setDescription}
                multiline
            />

            <View style={styles.buttonContainer}>
                <Button
                    title={loading ? 'Saving...' : isEditing ? 'Update Product' : 'Create Product'}
                    onPress={handleSubmit}
                    disabled={loading}
                />
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: '#fff',
        flexGrow: 1,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 5,
        marginTop: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        padding: 10,
        borderRadius: 5,
        fontSize: 16,
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    buttonContainer: {
        marginTop: 20,
        marginBottom: 30,
    },
});

export default FormScreen;
