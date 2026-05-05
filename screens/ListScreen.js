import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import EntryCard from "../components/EntryCard";

export default function ListScreen({ entries, deleteEntry }) {
  if (entries.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>No journal entries yet.</Text>
        <Text style={styles.emptyText}>
          Go to the Camera tab to create your first GeoJournal entry.
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={entries}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <EntryCard entry={item} deleteEntry={deleteEntry} />
      )}
      contentContainerStyle={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingBottom: 20,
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