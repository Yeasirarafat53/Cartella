// import React from 'react';
// import AppNavigator from './src/navigation/AppNavigator';

// function App() {
//   return <AppNavigator />;
// }

// export default App;


// App.js
import React, { useEffect } from 'react';
import AppNavigator from './src/navigation/AppNavigator';

// AdMob SDK
import mobileAds, { MaxAdContentRating } from 'react-native-google-mobile-ads';

function App() {
  useEffect(() => {
    // Optional: configure request preferences BEFORE initialize if you need (GDPR/test devices/child-directed flags)
    mobileAds()
      .setRequestConfiguration({
        // if you want to test on specific device(s) (safe dev testing), add device ids here:
        // testDeviceIdentifiers: ['ABCDEF012345'],
        // If you want non-personalized ads:
        // requestNonPersonalizedAdsOnly: true,
        maxAdContentRating: MaxAdContentRating.G,
      })
      .then(() => {
        // Initialize the SDK (only once, ideally at app launch)
        return mobileAds().initialize();
      })
      .then(adapterStatuses => {
        console.log('AdMob initialized', adapterStatuses);
      })
      .catch(err => {
        console.warn('AdMob init error', err);
      });
  }, []);

  return <AppNavigator />;
}

export default App;
