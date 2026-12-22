module.exports = {
  root: true,
  parser: "@babel/eslint-parser",
  plugins: ["react", "react-native"],
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react-native/all",
  ],
  env: {
    node: true,
    es6: true,
    jest: true,
  },
  settings: {
    react: {
      version: "detect",
    },
  },
  rules: {
    "react/react-in-jsx-scope": "off",
    // Ajoutez vos règles ESLint ici
  },
};
