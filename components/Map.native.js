import React from 'react';
import MapView, { Marker } from 'react-native-maps';

export default function Map({ style, initialRegion, children }) {
  return (
    <MapView
      style={style}
      initialRegion={initialRegion}
      provider="google"
    >
      {children}
    </MapView>
  );
}

export { Marker };
