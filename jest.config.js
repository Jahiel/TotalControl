// Babel inlines EXPO_PUBLIC_ variables during the transform, so tests need them set here.
[
  "ENDPOINT",
  "PLATFORM",
  "PROJECT_ID",
  "DATABASE_ID",
  "USER_COLLECTION_ID",
  "VIDEO_COLLECTION_ID",
].forEach((name) => {
  process.env[`EXPO_PUBLIC_APPWRITE_${name}`] = `test-${name}`;
});

module.exports = {
  preset: "jest-expo",
  // The preset does not transform .jsx files.
  transform: { "^.+\\.jsx$": "babel-jest" },
  setupFilesAfterEnv: ["@testing-library/jest-native/extend-expect"],
  transformIgnorePatterns: [
    "node_modules/(?!(jest-)?react-native|@react-native(-community)?|expo(nent)?|@expo(nent)?/.*|react-clone-referenced-element|@sentry/.*|@unimodules/.*|unimodules|sentry-expo|native-base)",
  ],
};
