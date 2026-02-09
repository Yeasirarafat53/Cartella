// src/ads/InterstitialAdComp.js
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { showInterstitial } from './adsManager';
// import { showInterstitial } from '../ads/';

export default function InterstitialAdComp() {
  return (
    <TouchableOpacity style={styles.btn} onPress={showInterstitial}>
      <Text style={styles.text}>Show Interstitial Ad</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: '#0b63d6',
    padding: 12,
    borderRadius: 10,
    marginVertical: 10,
  },
  text: {
    color: '#fff',
    fontWeight: '700',
    textAlign: 'center',
  },
});
