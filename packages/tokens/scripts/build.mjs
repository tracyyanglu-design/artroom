// Builds the tokens into CSS variables and JSON.
// Light mode + the Ink edition go on :root; dark mode overrides semantic colors under [data-theme="dark"].
import StyleDictionary from 'style-dictionary';
import { readFile, writeFile } from 'node:fs/promises';

const base = ['src/primitives/**/*.json', 'src/editions/ink/**/*.json'];

const light = new StyleDictionary({
  source: [...base, 'src/semantic/light.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      prefix: 'ar',
      buildPath: 'dist/css/',
      files: [{ destination: 'light.css', format: 'css/variables', options: { outputReferences: true } }],
    },
    json: {
      transformGroup: 'js',
      buildPath: 'dist/json/',
      files: [{ destination: 'tokens.json', format: 'json/nested' }],
    },
  },
});

const dark = new StyleDictionary({
  // Dark only overrides semantic colors; their references to primitives resolve from :root.
  log: { warnings: 'disabled' },
  source: [...base, 'src/semantic/dark.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      prefix: 'ar',
      buildPath: 'dist/css/',
      files: [{
        destination: 'dark.css',
        format: 'css/variables',
        filter: (token) => token.filePath.includes('semantic/dark'),
        options: { selector: '[data-theme="dark"]', outputReferences: true },
      }],
    },
  },
});

await light.buildAllPlatforms();
await dark.buildAllPlatforms();

const [l, d] = await Promise.all([
  readFile('dist/css/light.css', 'utf8'),
  readFile('dist/css/dark.css', 'utf8'),
]);
await writeFile('dist/css/artroom.css', `${l}\n${d}`);
console.log('Tokens built: dist/css/artroom.css');
