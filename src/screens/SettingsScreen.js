import React from 'react';
import {View, Text} from 'react-native';
import {commonStyles} from '../styles/commonStyles';

function SettingsScreen() {
  return (
    <View style={commonStyles.screenContainer}>
      <Text style={commonStyles.screenTitle}>⚙️ Settings Screen</Text>
      <Text style={commonStyles.screenText}>App Settings & Preferences</Text>
      <Text style={[commonStyles.screenText, {marginTop: 20}]}>
        Ekhane settings options add korben
      </Text>
    </View>
  );
}

export default SettingsScreen;