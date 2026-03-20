import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const rootDir = process.cwd();
const licenseFilePath = path.join(rootDir, 'src', 'devextreme-license.ts');
const isCiBuild =
  process.env.VERCEL === '1' ||
  process.env.CI === 'true' ||
  process.env.NODE_ENV === 'production';
const rawKey = process.env.DEVEXTREME_LICENSE_KEY?.trim() ?? '';

if (!rawKey) {
  if (isCiBuild) {
    console.error(
      'DEVEXTREME_LICENSE_KEY is not set. Add it in Vercel Project Settings -> Environment Variables.',
    );
    process.exit(1);
  }

  await mkdir(path.dirname(licenseFilePath), { recursive: true });
  await writeFile(licenseFilePath, "export const licenseKey = '';\n", 'utf8');
  console.warn('DEVEXTREME_LICENSE_KEY is not set. Generated an empty local license file.');
  process.exit(0);
}

const fileContents = `export const licenseKey = ${JSON.stringify(rawKey)};\n`;

await mkdir(path.dirname(licenseFilePath), { recursive: true });
await writeFile(licenseFilePath, fileContents, 'utf8');
console.log('Generated src/devextreme-license.ts from DEVEXTREME_LICENSE_KEY.');
