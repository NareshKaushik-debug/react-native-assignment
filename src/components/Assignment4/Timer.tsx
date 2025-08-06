import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';


const Timer: React.FC = () => {

    const [timer, setTimer] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setTimer(oldTime => oldTime + 1)
        }, 1000)

        return () => {
            clearInterval(interval);
        }
    }, []);

    return (
        <View style={styles.container}>
            <Text style={styles.timerText}>Timer:{timer} second(s)</Text>
        </View >
    );
};



export default Timer;

const styles = StyleSheet.create({
    container: {
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    timerText: {
        fontSize: 24,
    },
});
