import React, { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

const MemoizedComponent: React.FC = () => {

    const [count, setCount] = useState(0)
    const [input, setInput] = useState('')

    const increaseCount = () => setCount((prev) => prev + 1);

    const handleTextChange = (newText: string) => {
        setInput(newText);
    };

    return (<View style={styles.container}>
        <Text style={styles.text}>Counter: {count}</Text>
        <Button title="Increment" onPress={increaseCount} />

        <TextInput
            style={styles.input}
            placeholder="Enter value..."
            value={input}
            onChangeText={handleTextChange}
        />

        <ChildComponent text={input} />
    </View>)
}

const ChildComponent = React.memo(({ text }: { text: string }) => {
    return (
        <View style={styles.child}>
            <Text style={styles.text}>Text in child component: {text}</Text>
        </View>
    );
});


export default MemoizedComponent;

const styles = StyleSheet.create({
    container: {
        padding: 20,
        marginTop: 50,
    },
    text: {
        fontSize: 18,
        marginVertical: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: '#000',
        padding: 10,
        borderRadius: 6,
        marginBottom: 20,
    },
    child: {
        padding: 10,
        backgroundColor: '#f0f0f0',
        borderRadius: 6,
    }
})