// src/ads/adsManager.js  (Interstitial part)
import { InterstitialAd, AdEventType, TestIds } from 'react-native-google-mobile-ads';

const INTERSTITIAL_ID = __DEV__ ? TestIds.INTERSTITIAL : 'ca-app-pub-XXXXXXXXXXXX/YYYYYYYYYYY';

let interstitial = InterstitialAd.createForAdRequest(INTERSTITIAL_ID, {
  requestNonPersonalizedAdsOnly: true,
});

let isInterstitialReady = false;

// subscribe using addAdEventListener
const unsubscribeLoaded = interstitial.addAdEventListener(AdEventType.LOADED, () => {
  console.log('[Interstitial] LOADED');
  isInterstitialReady = true;
});

const unsubscribeError = interstitial.addAdEventListener(AdEventType.ERROR, (error) => {
  console.warn('[Interstitial] ERROR', error);
  isInterstitialReady = false;
});

const unsubscribeClosed = interstitial.addAdEventListener(AdEventType.CLOSED, () => {
  console.log('[Interstitial] CLOSED — loading next');
  isInterstitialReady = false;
  interstitial.load(); // load next one
});

// start loading
interstitial.load();

// To clean up if needed:
// unsubscribeLoaded(); unsubscribeError(); unsubscribeClosed();

export function showInterstitial() {
  if (isInterstitialReady && interstitial) {
    interstitial.show();
  } else {
    console.log('[Interstitial] not ready — loading now');
    interstitial.load();
  }
}
