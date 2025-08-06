import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

const DarkModeToggleComponent = () => {
  const [isDarkModeActive, setIsDarkModeActive] = useState(false);

  const changeMode = () => setIsDarkModeActive((prev) => !prev);

  const backgroundColor = isDarkModeActive ? '#121212' : '#ffffff';
  const textColor = isDarkModeActive ? '#ffffff' : '#000000';

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={[styles.text, { color: textColor }]}>
        {isDarkModeActive ? 'Dark Mode' : 'Light Mode'}
      </Text>

      <Switch
        value={isDarkModeActive}
        onValueChange={changeMode}
        thumbColor={isDarkModeActive ? '#f4f3f4' : '#f4f3f4'}
        trackColor={{ false: '#767577', true: '#81b0ff' }}
      />
    </View>
  );
};

export default DarkModeToggleComponent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 32,
    marginBottom: 30,
  },
});