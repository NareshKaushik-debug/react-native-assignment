import React, { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';

const ToDoList: React.FC = () => {

    const [todoItems, setToDoItems] = useState<string[]>([])
    const [input, setInput] = useState('')

    const removeItems = (itemToRemove: string) => {
        const updatedItems = todoItems.filter((item: string) => (item !== itemToRemove))
        setToDoItems(updatedItems)
    }

    const addItems = () => {
        setToDoItems([...todoItems, input])
        setInput('')
    }

    const TodoItem = ({ item }: { item: string }) => {
        return (<View style={styles.todoItemStyle}>
            <Text style={styles.textStyle}>{item}</Text>
            <View style={styles.buttonStyle}>
                <Button title='Delete' onPress={() => removeItems(item)}></Button>
            </View>
        </View>);
    }

    return (<View style={styles.container}>
        <TextInput style={styles.textInputStyle} onChangeText={setInput} value={input} placeholder='Enter value'></TextInput>
        <Button title='Add' onPress={addItems}></Button>
        <FlatList
            data={todoItems}
            keyExtractor={item => item}
            renderItem={TodoItem}
        />
    </View>);
}

export default ToDoList;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        margin: 50
    },
    textInputStyle: {
        height: 40,
        margin: 12,
        borderWidth: 1,
        padding: 10
    },
    textStyle: {
        fontSize: 20,
        marginTop: 20
    },
    todoItemStyle: {
        flexDirection: 'row',
        padding: 5,
        fontSize: 32,
        alignItems:'stretch'
    },
    buttonStyle: {
        padding: 5,
        margin: 10,
        fontSize: 32
    }
});