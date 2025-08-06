import React from 'react';
import { View, StyleSheet, Text } from 'react-native';

const Greetings: React.FC<GreetingMessage> = ({ name, message }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.textStyle}>Hi {name}</Text>
            <Text style={styles.textStyle}>{message}</Text>
        </View>
    )
};

export default Greetings;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent:"flex-start"
    },
    textStyle: {
        fontSize: 20,
        color: "#000000",
        marginLeft:10
    }
});

interface GreetingMessage {
    name: string,
    message: string
}