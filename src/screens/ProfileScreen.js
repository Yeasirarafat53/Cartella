import React from 'react';
import {View, Text, TouchableOpacity, Alert} from 'react-native';
import {commonStyles} from '../styles/commonStyles';

function ProfileScreen({navigation}) {
  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          onPress: () => {
            // Login screen e fire jabe
            navigation.replace('Login');
          },
          style: 'destructive',
        },
      ],
    );
  };

  return (
    <View style={commonStyles.screenContainer}>
      <Text style={commonStyles.screenTitle}>👤 Profile Screen</Text>
      <Text style={commonStyles.screenText}>User Profile Information</Text>
      
      <TouchableOpacity
        style={commonStyles.logoutButton}
        onPress={handleLogout}>
        <Text style={commonStyles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

export default ProfileScreen;