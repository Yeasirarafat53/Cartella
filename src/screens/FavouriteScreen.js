import { StyleSheet, Text, View } from 'react-native'
import React, { useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native';
import { showInterstitial } from '../ads/adsManager';

const FavouriteScreen = () => {
    useFocusEffect(
    useCallback(() => {
      showInterstitial();
    }, [])
  );

  return (
    <View>
      <Text>FavouriteScreen</Text>
    </View>
  )
}

export default FavouriteScreen

const styles = StyleSheet.create({})