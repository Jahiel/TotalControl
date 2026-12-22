# TotalControl

A React Native (Expo) mobile app with email accounts and a video feed, backed by [Appwrite](https://appwrite.io).

TotalControl was started as a single dashboard for everyday services: weather, home automation, NAS, calendar and notes. **None of those integrations exist yet.** The project is an unfinished prototype, and the interface is mostly in French.

## Status

| Feature | State |
|---|---|
| Sign-up, sign-in and persistent session | Implemented |
| Home feed with pull-to-refresh | Implemented |
| Latest videos carousel with playback | Implemented |
| Playback from the main feed | Placeholder |
| Search, bookmarks, video creation, profile | Placeholder screens |
| Weather, home automation, NAS, calendar, notes, to-do list | Not started |

## Stack

- Expo SDK 50, React Native 0.73, Expo Router
- NativeWind (Tailwind CSS)
- Appwrite for authentication and data

## Getting started

You need Node.js 20 and an Appwrite project.

1. Install the dependencies:

   ```bash
   git clone https://github.com/Jahiel/TotalControl.git
   cd TotalControl
   npm ci
   ```

2. In the Appwrite console, enable email/password authentication and add an Android or iOS platform with the ID `com.totalcontrol.app`.

3. Create a database with two collections, and give signed-in users the permissions they need on each:

   | Collection | Attributes |
   |---|---|
   | Users | `accountId`, `email`, `username`, `avatar` |
   | Videos | `title`, `thumbnail`, `video`, `creator` (relationship to Users) |

4. Copy `.env.example` to `.env.local` and fill in your Appwrite IDs. These values are embedded in the app, so never put an API key there. Access is controlled by your Appwrite permissions.

5. Start the app:

   ```bash
   npm start
   ```

The project includes `expo-dev-client`, so run it in a development build, or press `s` in the Expo terminal to switch to Expo Go. For EAS builds, run `eas init` to link your own Expo project.

## Scripts

| Command | Purpose |
|---|---|
| `npm start` | Start the Expo development server |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Jest tests |

## Project layout

```
app/         Screens and navigation (Expo Router)
components/  Reusable UI components
context/     Session state
lib/         Appwrite client and data hook
constants/   Image and icon exports
assets/      Fonts, icons and images
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for bug reports and project rules, and [SECURITY.md](SECURITY.md) to report a vulnerability.

## License

The code is released under the [MIT License](LICENSE). The Poppins fonts in `assets/fonts` are licensed separately under the [SIL Open Font License 1.1](https://openfontlicense.org).
