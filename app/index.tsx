import React, { useState } from 'react';
import { View, Button, StyleSheet, SafeAreaView } from 'react-native';
import Exercise1 from '../app-example/components/exercise1';
import Exercise2 from '../app-example/components/exercise2';
import Exercise3 from '../app-example/components/exercise3';

const App = () => {
  const [screen, setScreen] = useState<'auth' | 'feed' | 'gallery'>('auth');

  const renderScreen = () => {
    switch (screen) {
      case 'auth':
        return <Exercise1 />;
      case 'feed':
        return <Exercise2 />;
      case 'gallery':
        return <Exercise3 />;
      default:
        return <Exercise1 />;
    }
  };

  return (
    <SafeAreaView style={styles.appContainer}>
      <View style={styles.navBar}>
        <Button title="Auth Form" onPress={() => setScreen('auth')} />
        <Button title="Social Feed" onPress={() => setScreen('feed')} />
        <Button title="Gallery Grid" onPress={() => setScreen('gallery')} />
      </View>
      <View style={styles.screenContainer}>{renderScreen()}</View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    backgroundColor: '#eee',
  },
  screenContainer: {
    flex: 1,
  },
});

export default App;
