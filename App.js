import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import AsyncStorage from "@react-native-async-storage/async-storage";

import ListScreen from "./screens/ListScreen";
import CameraScreen from "./screens/CameraScreen";
import MapScreen from "./screens/MapScreen";

const Tab = createBottomTabNavigator();
const STORAGE_KEY = "GEOJOURNAL_ENTRIES";

export default function App() {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    loadEntries();
  }, []);

  useEffect(() => {
    saveEntries();
  }, [entries]);

  const loadEntries = async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) {
        setEntries(JSON.parse(saved));
      }
    } catch (error) {
      console.log("Error loading entries:", error);
    }
  };

  const saveEntries = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch (error) {
      console.log("Error saving entries:", error);
    }
  };

  const addEntry = (entry) => {
    setEntries((current) => [entry, ...current]);
  };

  const deleteEntry = (id) => {
    setEntries((current) => current.filter((entry) => entry.id !== id));
  };

  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Journal">
          {() => <ListScreen entries={entries} deleteEntry={deleteEntry} />}
        </Tab.Screen>

        <Tab.Screen name="Camera">
          {() => <CameraScreen addEntry={addEntry} />}
        </Tab.Screen>

        <Tab.Screen name="Map">
          {() => <MapScreen entries={entries} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}