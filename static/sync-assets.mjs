import { cp, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(here, '..');
const source = join(projectRoot, 'public');
const target = join(here, 'public');

const files = ['favicon.svg', 'shehzad-khan-resume.pdf'];
const directories = ['images/projects/thumbs', 'images/projects/full'];

await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });

for (const file of files) {
    await cp(join(source, file), join(target, file));
}

for (const directory of directories) {
    await cp(join(source, directory), join(target, directory), {
        recursive: true,
    });
}

console.log(`Synced static assets from public/ into static/public/`);
