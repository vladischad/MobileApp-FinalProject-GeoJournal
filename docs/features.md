# Features

## Camera Capture

The Camera screen uses `expo-camera` to capture a photo and preview it before saving.

## Entry Notes

Users can type a short note for each photo entry.

## Local Storage

Entries are stored in AsyncStorage so they survive app restarts.

## Location Data

If location permission is granted, the app captures latitude and longitude for the saved entry.

## Media Library

If media library permission is granted, the app also saves the photo to the device library.

## Journal List

Saved entries appear in the Journal tab with their note, timestamp, and location details.

## Map View

Entries with coordinates are shown on a map with markers.

## Share and Delete

Each journal card includes actions to share the image or delete the entry.
