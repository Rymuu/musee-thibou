// Crée la configuration locale après `npm install`, sans jamais écraser celle qui existe.
import { constants, copyFileSync } from 'node:fs';

const folder = new URL('../src/environments/', import.meta.url);

try {
  copyFileSync(
    new URL('environment.example.ts', folder),
    new URL('environment.ts', folder),
    constants.COPYFILE_EXCL,
  );
  console.log('Configuration créée : src/environments/environment.ts');
} catch (error) {
  if (error.code !== 'EEXIST') {
    throw error;
  }
}
