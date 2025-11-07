import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import Map, { Marker } from './components/Map';

export default function App() {
  const initialRegion = {
    latitude: 35.6762,
    longitude: 139.6503,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  return (
    <View style={styles.container}>
      <Map
        style={styles.map}
        initialRegion={initialRegion}
      >
        <Marker
          coordinate={{
            latitude: 35.6762,
            longitude: 139.6503,
          }}
          title="Tokyo"
          description="東京"
        />
      </Map>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
});
