import AsyncStorage from '@react-native-async-storage/async-storage';

// Function to fetch user data
export const fetchUserData = async () => {
  try {
    const storedUserData = await AsyncStorage.getItem('userData');
    if (storedUserData) {
      return JSON.parse(storedUserData); // Return parsed user data
    }
    return null; // If no user data found, return null
  } catch (error) {
    console.error('Error fetching user data', error);
    return null; // In case of error, return null
  }
};
