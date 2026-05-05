import * as Sharing from "expo-sharing";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function EntryCard({ entry, deleteEntry }) {
  const shareEntry = async () => {
    try {
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(entry.imageUri);
      } else {
        Alert.alert("Sharing is not available on this device.");
      }
    } catch (error) {
      Alert.alert("Error", "Could not share this entry.");
    }
  };

  return (
    <View style={styles.card}>
      <Image source={{ uri: entry.imageUri }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.note}>
          {entry.note ? entry.note : "No note added"}
        </Text>

        <Text style={styles.date}>
          {new Date(entry.timestamp).toLocaleString()}
        </Text>

        <Text style={styles.location}>
          Lat: {entry.latitude?.toFixed(4)} | Long: {entry.longitude?.toFixed(4)}
        </Text>

        <View style={styles.buttons}>
          <TouchableOpacity style={styles.shareButton} onPress={shareEntry}>
            <Text style={styles.buttonText}>Share</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => deleteEntry(entry.id)}
          >
            <Text style={styles.buttonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    margin: 12,
    borderRadius: 12,
    overflow: "hidden",
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 220,
  },
  info: {
    padding: 12,
  },
  note: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
  },
  date: {
    fontSize: 13,
    color: "#555",
    marginBottom: 4,
  },
  location: {
    fontSize: 12,
    color: "#777",
  },
  buttons: {
    flexDirection: "row",
    marginTop: 10,
    gap: 10,
  },
  shareButton: {
    backgroundColor: "#2f80ed",
    padding: 10,
    borderRadius: 8,
  },
  deleteButton: {
    backgroundColor: "#d9534f",
    padding: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});