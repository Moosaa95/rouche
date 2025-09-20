import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function Index() {
  useEffect(() => {
    // Simulate checking if user has seen onboarding or is logged in
    const checkAppState = async () => {
      // In a real app, you would check AsyncStorage or secure storage
      // For demo purposes, we'll always redirect to onboarding
      
      setTimeout(() => {
        // Redirect to onboarding for first-time users
        router.replace('/onboarding');
        
        // For returning users who have completed onboarding but not logged in:
        // router.replace('/auth');
        
        // For logged in users:
        // router.replace('/(tabs)');
      }, 1000);
    };

    checkAppState();
  }, []);

  return (
    <View style={styles.container}>
      {/* You can add a loading spinner or splash screen here */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1f2937',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
