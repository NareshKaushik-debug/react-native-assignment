import React, { useState, useEffect } from 'react';
import { SafeAreaView, Text, View, FlatList, StyleSheet, ActivityIndicator } from 'react-native';

function useFetch<T>(url: string) {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch(url);
                if (!response.ok) throw new Error(`Error: ${response.status}`);
                const json = await response.json();
                setData(json);
                setError(null);
            } catch (err: any) {
                setError(err.message);
                setData(null)
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, [url]);

    return { data, loading, error };
}

type User = {
    id: number;
    name: string;
    username: string,
    email: string;
};

const FetchDataComponent = () => {
    const { data: users, loading, error } = useFetch<User[]>(
        'https://jsonplaceholder.typicode.com/users'
    );

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>User List</Text>

            {loading && <ActivityIndicator size="large" color="#000700" />}
            {error && <Text style={styles.error}>Error: {error}</Text>}

            {users && (
                <FlatList
                    data={users}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <View style={styles.card}>
                            <Text style={styles.name}>{`Name: ${item.name}`}</Text>
                            <Text style={styles.text}>{`UserName:${item.username}`}</Text>
                            <Text style={styles.text}>{`Email:${item.email}`}</Text>
                        </View>
                    )}
                />
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        padding: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 16,
        textAlign: 'center',
    },
    card: {
        backgroundColor: '#FFFFCC',
        padding: 12,
        borderRadius: 8,
        marginBottom: 12,
    },
    name: {
        fontSize: 18,
        fontWeight: '600',
    },
    text: {
        fontSize: 16,
        color: '#333',
    },
    error: {
        color: '#FF0000',
        marginTop: 10,
        textAlign: 'center',
    },
});

export default FetchDataComponent;