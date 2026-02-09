import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';

export default function AdBanner({ unitId }) {

  // PRODUCTION ID এখানে বসবে ⬇⬇⬇
  const realBannerId = "ca-app-pub-6867623704259802/1056615736";

  const adUnitId = __DEV__ ? TestIds.BANNER : (unitId || realBannerId);

  return (
    <View style={styles.container}>
      <BannerAd
        unitId={adUnitId}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{
          requestNonPersonalizedAdsOnly: true,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: Platform.OS === 'ios' ? 20 : 10,
  },
});
