
**Create Project**
npx @react-native-community/cli@latest init Project_Name

**Install React Navigatiom**
- npm install @react-navigation/native
- npm install react-native-screens react-native-safe-area-context
- npm install @react-navigation/native-stack

**Install Nativewind**
- npm install nativewind react-native-reanimated react-native-safe-area-context@5.4.0
- npm install --dev tailwindcss@^3.4.17 prettier-plugin-tailwindcss@^0.5.11
If this gives error then need to install updated version of prettier
- npm uninstall prettier
- npm install -D prettier@^3.0.0 tailwindcss@^3.4.17 prettier-plugin-tailwindcss@^0.5.11
- npm install --dev tailwindcss@^3.4.17 prettier-plugin-tailwindcss@^0.5.11

**Create Tailwind config**
- npx tailwindcss init

**Update tailwind.config.js:**
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.tsx", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
}

**Add Babel plugin**
- Update babel.config.js:
module.exports = {
  presets: ['module:@react-native/babel-preset','nativewind/babel'],
  plugins: ['react-native-reanimated/plugin'],
};


**Create Global CSS and Update**
@tailwind base;
@tailwind components;
@tailwind utilities;

**Update Metro Config**
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const { withNativeWind } = require("nativewind/metro");

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */

const config = mergeConfig(getDefaultConfig(__dirname), {
    /* your config */
});

module.exports = withNativeWind(config, { input: "./global.css" });
// module.exports = mergeConfig(getDefaultConfig(__dirname), config);

**Install Icons**
npm i react-native-heroicons react-native-svg

**Start**
- npm start OR npx react-native start --reset-cache
- npm run android