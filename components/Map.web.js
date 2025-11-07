import React from 'react';
import { View } from 'react-native';

export default function Map({ style, initialRegion }) {
  const { latitude, longitude } = initialRegion;
  const zoom = 12;
  
  const mapUrl = `https://www.google.com/maps?q=${latitude},${longitude}&z=${zoom}&output=embed`;
  
  return (
    <View style={style}>
      <iframe
        src={mapUrl}
        style={{
          width: '100%',
          height: '100%',
          border: 0,
        }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </View>
  );
}

export function Marker() {
  return null;
}
