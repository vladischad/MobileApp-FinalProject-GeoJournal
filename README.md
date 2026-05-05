# GeoJournal
* Author: Vlad Maliutin
* Class: CS402
* Semester: Spring 2026

GeoJournal is an Expo mobile app for capturing photo journal entries with notes and location data. Each entry can be viewed in a list, shared, deleted, and plotted on a map when location information is available.

## Features

- Take a photo with the in-app camera
- Attach a note to each entry
- Save the entry locally with timestamp and optional location metadata
- View all entries in a journal list
- Open entries on a map when coordinates are available
- Share a saved photo from the journal

## Getting Started

1. Install dependencies.

   ```bash
   npm install
   ```

2. Start the app.

   ```bash
   npx expo start
   ```

3. Run it on a device, simulator, or Expo Go from the Expo developer tools.

## Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Launch on Android
- `npm run ios` - Launch on iOS
- `npm run web` - Launch in a web browser
- `npm run lint` - Run the project linter
- `npm run reset-project` - Restore the starter project structure

## Permissions

GeoJournal requests permissions for:

- Camera access for taking photos
- Location access for capturing coordinates
- Media library access for saving photos to the device

If a permission is denied, the app still saves the journal entry, but the related optional feature may be skipped.

## Project Structure

- `App.js` - Application entry point and tab navigation
- `screens/CameraScreen.js` - Camera capture and entry save flow
- `screens/ListScreen.js` - Journal list view
- `screens/MapScreen.js` - Map display for location-tagged entries
- `components/EntryCard.js` - Journal entry card with share and delete actions
- `docs/` - Project documentation

## Documentation

Start with [docs/index.md](docs/index.md) for the full docs index.

## Notes

This project uses a classic React Navigation tab setup in `App.js` rather than file-based routing.
