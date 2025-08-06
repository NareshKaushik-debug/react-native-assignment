import React, { useState } from 'react';
import { Text, View, Button, StyleSheet } from 'react-native';

const ToggleHandler: React.FC = () => {

    const [visibility, setVisibility] = useState(true)


    return (
        <View style={styles.container}>
            <Text style={styles.textStyle}>{visibility ? "Description Text" : ""}</Text>
            <Button title={!visibility ? 'Show Details' : 'Hide details'} onPress={() => setVisibility(!visibility)}></Button>
        </View>
    )
}

export default ToggleHandler;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        marginTop: 100
    },
    textStyle: {
        fontSize: 20,
        color: "#F00F00",
        textAlign: "center",
        margin: 50
    }
}
)