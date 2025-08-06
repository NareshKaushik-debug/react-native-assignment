import React from 'react';
import { View, StyleSheet } from 'react-native';
import Greetings from './Greetings';

const GreetingCard: React.FC = () => {
    return (
        <View style={styles.container}>
            <Greetings name='Vipul' message='How are you?'></Greetings>
            <Greetings name='Sarthak' message='React is fun.'></Greetings>
            <Greetings name='Sam' message='This is 2nd assignment.'></Greetings>
        </View >
    )
};

export default GreetingCard;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFFFF",
    }
});