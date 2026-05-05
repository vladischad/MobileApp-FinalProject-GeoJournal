import { StyleSheet, Text, View } from "react-native";
import MapView, { Marker } from "react-native-maps";

export default function MapScreen({ entries }) {
  const entriesWithLocation = entries.filter(
    (entry) => entry.latitude && entry.longitude
  );

  if (entriesWithLocation.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>No map entries yet.</Text>
        <Text style={styles.emptyText}>
          Entries with location data will appear here.
        </Text>
      </View>
    );
  }

  const firstEntry = entriesWithLocation[0];

  return (
    <MapView
      style={styles.map}
      initialRegion={{
        latitude: firstEntry.latitude,
        longitude: firstEntry.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      }}
    >
      {entriesWithLocation.map((entry) => (
        <Marker
          key={entry.id}
          coordinate={{
            latitude: entry.latitude,
            longitude: entry.longitude,
          }}
          title={entry.note ? entry.note : "GeoJournal Entry"}
          description={new Date(entry.timestamp).toLocaleString()}
        />
      ))}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 16,
    textAlign: "center",
    color: "#555",
  },
});