# Architecture

## App Shell

The app entry point is `App.js`. It sets up bottom tab navigation for the Journal, Camera, and Map screens.

## State Flow

- `App.js` keeps the master `entries` array in React state.
- `CameraScreen.js` creates new entries and passes them up through `addEntry`.
- `ListScreen.js` renders the full entry list.
- `MapScreen.js` filters for entries that have coordinates.

## Persistence

Entries are persisted to AsyncStorage using a single storage key.

## Main Components

- `screens/CameraScreen.js`
- `screens/ListScreen.js`
- `screens/MapScreen.js`
- `components/EntryCard.js`

## Data Shape

An entry includes:

- `id`
- `imageUri`
- `note`
- `timestamp`
- `latitude`
- `longitude`
