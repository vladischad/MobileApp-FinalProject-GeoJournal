import { CameraView, useCameraPermissions } from "expo-camera";
import * as Location from "expo-location";
import * as MediaLibrary from "expo-media-library";
import { useRef, useState } from "react";
import {
    Alert,
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function CameraScreen({ addEntry }) {
  const cameraRef = useRef(null);

  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState(null);
  const [note, setNote] = useState("");
  const [cameraReady, setCameraReady] = useState(false);

  const takePhoto = async () => {
    if (!cameraPermission?.granted) {
      await requestCameraPermission();
      return;
    }

    if (!cameraReady || !cameraRef.current?.takePictureAsync) {
      Alert.alert("Camera not ready", "Please wait a moment and try again.");
      return;
    }

    try {
      const picture = await cameraRef.current.takePictureAsync({
        quality: 0.7,
      });

      setPhoto(picture.uri);
    } catch (error) {
      Alert.alert("Error", "Could not take photo.");
    }
  };

  const saveEntry = async () => {
    if (!photo) {
      Alert.alert("Missing photo", "Take a photo first.");
      return;
    }

    const newEntry = {
      id: Date.now().toString(),
      imageUri: photo,
      note: note,
      timestamp: new Date().toISOString(),
      latitude: null,
      longitude: null,
    };

    addEntry(newEntry);

    setPhoto(null);
    setCameraReady(false);
    setNote("");

    Alert.alert("Saved", "Journal entry saved successfully.");

    try {
      const locationPermission = await Location.requestForegroundPermissionsAsync();
      if (locationPermission.status === "granted") {
        const location = await Location.getCurrentPositionAsync({});
        newEntry.latitude = location.coords.latitude;
        newEntry.longitude = location.coords.longitude;
      }
    } catch (locationError) {
      console.log("Location unavailable:", locationError);
    }

    try {
      const mediaPermission = await MediaLibrary.requestPermissionsAsync();
      if (mediaPermission.status === "granted") {
        await MediaLibrary.saveToLibraryAsync(photo);
      }
    } catch (mediaError) {
      console.log("Could not save image to library:", mediaError);
    }
  };

  if (!cameraPermission) {
    return (
      <View style={styles.center}>
        <Text>Checking camera permission...</Text>
      </View>
    );
  }

  if (!cameraPermission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.permissionText}>
          Camera permission is required.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={requestCameraPermission}
        >
          <Text style={styles.buttonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (photo) {
    return (
      <View style={styles.container}>
        <Image source={{ uri: photo }} style={styles.preview} />

        <TextInput
          style={styles.input}
          placeholder="Add a note..."
          value={note}
          onChangeText={setNote}
          multiline
        />

        <TouchableOpacity style={styles.button} onPress={saveEntry}>
          <Text style={styles.buttonText}>Save Entry</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => {
            setPhoto(null);
            setCameraReady(false);
          }}
        >
          <Text style={styles.buttonText}>Retake Photo</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing="back"
        onCameraReady={() => setCameraReady(true)}
      />

      <TouchableOpacity
        style={styles.captureButton}
        onPress={takePhoto}
        disabled={!cameraReady}
      >
        <Text style={styles.buttonText}>Take Photo</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  captureButton: {
    backgroundColor: "#2f80ed",
    padding: 16,
    alignItems: "center",
  },
  button: {
    backgroundColor: "#2f80ed",
    padding: 14,
    margin: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  secondaryButton: {
    backgroundColor: "#555",
    padding: 14,
    marginHorizontal: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  preview: {
    width: "100%",
    height: 350,
  },
  input: {
    margin: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    minHeight: 90,
    textAlignVertical: "top",
    fontSize: 16,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  permissionText: {
    fontSize: 16,
    marginBottom: 12,
    textAlign: "center",
  },
});