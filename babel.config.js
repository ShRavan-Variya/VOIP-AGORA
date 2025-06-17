module.exports = {
  presets: ['module:@react-native/babel-preset'],
  env: {
    production: {
      plugins: ['react-native-paper/babel'],
    },
  },
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          tests: ['./tests/'],
          '@app': './src',
          '@components': './src/components',
          '@constants': './src/constants',
          '@theme': './src/theme',
        },
      },
    ],
    ['react-native-reanimated/plugin', {globals: ['__scanCodes']}],
  ],
};
