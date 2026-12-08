// Tests written by the lead tester. Change them only with a stated reason.
module.exports = {
  preset: 'jest-expo',
  testTimeout: 180000,
  rootDir: __dirname,
  roots: ['<rootDir>/__tests__'],
  // Shared files live outside this folder; resolve their packages from here only, as Metro does.
  modulePaths: ['<rootDir>/node_modules', '<rootDir>/node_modules/expo/node_modules', '<rootDir>/node_modules/expo-router/node_modules'],
  moduleNameMapper: {
    '^@firebase/auth$': '<rootDir>/node_modules/@firebase/auth/dist/rn/index.js',
    '^(react|firebase|@firebase/[^/]+|@babel/runtime)(/.*)?$': '<rootDir>/node_modules/$1$2',
    '^@shared/(.*)$': '<rootDir>/../src/$1',
    // Shared web code imports the web Firebase setup; tests get the native one, as in Metro.
    '^(\\.\\./services|\\.)/firebase$': '<rootDir>/src/services/firebase',
    '^@react-native-async-storage/async-storage$': '@react-native-async-storage/async-storage/jest/async-storage-mock',
  },
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|react-native-svg|firebase|@firebase/.*|standard-navigation))',
  ],
};
