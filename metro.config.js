// The app shares game logic with the Astro site in the parent folder (`../src`).
// Metro watches that folder, but resolves every package from this app's own
// node_modules so React and Firebase are never loaded twice.
const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const app = __dirname;
const web = path.resolve(app, '..');
const config = getDefaultConfig(app);

config.watchFolders = [path.join(web, 'src'), path.join(web, 'public')];
config.resolver.nodeModulesPaths = [path.join(app, 'node_modules'), path.join(app, 'node_modules', 'expo-router', 'node_modules'), path.join(app, 'node_modules', 'expo', 'node_modules')];
config.resolver.disableHierarchicalLookup = true;

// Shared code imports the web Firebase setup (`./firebase`, `../services/firebase`).
// Inside the app those imports get the native setup instead.
const webFirebase = path.join(web, 'src', 'services', 'firebase.ts');
const nativeFirebase = path.join(app, 'src', 'services', 'firebase.ts');
const resolve = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (/(^|\/)firebase$/.test(moduleName) && moduleName.startsWith('.')) {
    const target = path.resolve(path.dirname(context.originModulePath), moduleName) + '.ts';
    if (target === webFirebase) return { type: 'sourceFile', filePath: nativeFirebase };
  }
  return (resolve ?? context.resolveRequest)(context, moduleName, platform);
};

module.exports = config;
