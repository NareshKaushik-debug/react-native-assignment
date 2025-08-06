import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const Counter: React.FC = () => {

    const [counter, setCouter] = useState(0)


    return (
        <View style={styles.buttonStyle}>
            <Button title='+' onPress={() => setCouter(counter + 1)} />
            <Text style={styles.textCount}>{counter}</Text>
            <Button title='-' onPress={() => setCouter(counter - 1)} />
        </View>
    );
};

export default Counter;

const styles = StyleSheet.create({
    textCount: {
        fontSize: 32,
        textAlign: "center",
        color: "#000000",
    },
    buttonStyle: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        padding: 70,
        backgroundColor: "#FFFFFF"
    }
});