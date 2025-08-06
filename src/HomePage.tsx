import React, { ReactNode } from 'react';
import { SafeAreaView, ScrollView, View, Text, StyleSheet } from 'react-native';
import Counter from './components/Assignment1/Counter';
import GreetingCard from './components/Assignment2/GreetingCard';
import ToggleHandler from './components/Assignment3/ToggleHandling';
import Timer from './components/Assignment4/Timer';
import InputHandler from './components/Assignment5/InputHandler';
import ToDoList from './components/Assignment6/ToDoList';
import ResponsiveGrid from './components/Assignment7/ResponsiveGrid';
import MemoizedComponent from './components/Assignment8/MemoizedComponent';
import DarkModeToggleComponent from './components/Assignment10/DarkModeToggleComponent';
import FetchDataComponent from './components/Assignment9/FetchDataComponent';

const HomePage: React.FC = () => {
    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView nestedScrollEnabled={true} contentContainerStyle={styles.container}>
                <Text style={styles.title}>React Native Assement</Text>

                <ComponentArea title="Assigment1: Counter">
                    <Counter />
                </ComponentArea>

                <ComponentArea title="Assignment 2: Greeting Cards">
                    <GreetingCard />
                </ComponentArea>

                <ComponentArea title="Assignment 3: Toggle Handling">
                    <ToggleHandler />
                </ComponentArea>

                <ComponentArea title="Assignment 4: Timer">
                    <Timer />
                </ComponentArea>

                <ComponentArea title="Assignment 5: Input Handler">
                    <InputHandler />
                </ComponentArea>

                <ComponentArea title="Assignment 6: ToDo List">
                    <ToDoList />
                </ComponentArea>
                <ComponentArea title="Assignment 7: Responsive Grid">
                    <ResponsiveGrid />
                </ComponentArea>

                <ComponentArea title="Assignment 8: Memoized Component">
                    <MemoizedComponent />
                </ComponentArea>

                <ComponentArea title="Assignment 9: User Data Fetch">
                    <FetchDataComponent />
                </ComponentArea>

                <ComponentArea title="Assignment 10: Dark Mode Toggle">
                    <DarkModeToggleComponent />
                </ComponentArea>
            </ScrollView>
        </SafeAreaView>
    );

}

export default HomePage;

type ComponentProps = {
    title: string;
    children: ReactNode;
};

const ComponentArea: React.FC<ComponentProps> = ({ title, children }) => {
    return (
        <View style={styles.component}>
            <Text style={styles.componentTitle}>{title}</Text>
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    container: {
        padding: 15,
        backgroundColor: '#FFFFFF',
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    componentTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    component: {
        marginBottom: 25,
    }
});


