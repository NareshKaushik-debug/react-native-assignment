import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, TextInput } from 'react-native';

const InputHandler: React.FC = () => {

    const [name, setName] = useState('')
    const [btnPressed, setBtnPressed] = useState(false)

    return (<View style={styles.container}>
        <TextInput style={styles.textInputStyle} onChangeText={setName}></TextInput>
        <Button title='Submit' onPress={() => { setBtnPressed(true) }}></Button>
        {btnPressed ? <Text style={styles.textStyle}>Hello {name}</Text> : null}
    </View>)
}

export default InputHandler;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        margin:50
    },
    textInputStyle: {
        height: 40,
        margin: 12,
        borderWidth: 1,
        padding: 10
    },
    textStyle: {
        fontSize:20,
        marginTop:50
    }
});