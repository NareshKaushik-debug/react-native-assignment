import React from 'react';
import { StyleSheet, Text, View } from 'react-native';


const ResponsiveGrid: React.FC = () => {
    const data = [
        { 'title': 'Card 1', 'description': 'Description for Card 1' },
        { 'title': 'Card 2', 'description': 'Description for Card 2' },
        { 'title': 'Card 3', 'description': 'Description for Card 3' },
        { 'title': 'Card 4', 'description': 'Description for Card 4' },
        { 'title': 'Card 5', 'description': 'Description for Card 5' },
        { 'title': 'Card 6', 'description': 'Description for Card 6' }
    ]



    return (
        <View style={styles.container}>
            {data.map((data, index) => (
                <View style={styles.gridItem}>
                    <Text style={styles.itemText}>{data.title}</Text>
                    <Text style={styles.itemText}>{data.description}</Text>
                </View>
            ))}
        </View>
    )
};

export default ResponsiveGrid;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        paddingTop: 20,
    },
    gridItem: {
        width: '30%',
        height: '30%',
        backgroundColor: '#f0f0f0',
        marginBottom: 10,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
    },
    itemText: {
        fontSize: 16,
        fontWeight: 'bold',
        padding: 5
    }
})