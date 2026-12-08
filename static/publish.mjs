/**
 * Publishes the already-built static site in dist-static/ to the gh-pages
 * branch of a GitHub repository.
 *
 * Usage: node static/publish.mjs <owner>/<repo>
 */
import { execFileSync } from 'node:child_process';
import { cp, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(here, '..');
const buildDirectory = join(projectRoot, 'dist-static');
const stagingDirectory = join(projectRoot, '.pages-publish');

const repository = process.argv[2];

if (!repository || !/^[\w.-]+\/[\w.-]+$/.test(repository)) {
    console.error('Usage: node static/publish.mjs <owner>/<repo>');
    process.exit(1);
}

const entries = await readdir(buildDirectory).catch(() => {
    console.error('dist-static/ is missing. Run `npm run build:static` first.');
    process.exit(1);
});

if (entries.length === 0) {
    console.error('dist-static/ is empty. Run `npm run build:static` first.');
    process.exit(1);
}

await rm(stagingDirectory, { recursive: true, force: true });
await cp(buildDirectory, stagingDirectory, { recursive: true });

// Jekyll would otherwise ignore files it does not expect.
await writeFile(join(stagingDirectory, '.nojekyll'), '');

const run = (args) =>
    execFileSync('git', args, {
        cwd: stagingDirectory,
        stdio: 'inherit',
    });

run(['init', '--quiet']);
run(['add', '--all']);
run([
    '-c',
    'user.name=Shehzad Khan',
    '-c',
    'user.email=shehzad@naturetech.ltd',
    'commit',
    '--quiet',
    '-m',
    'Deploy portfolio',
]);
run(['branch', '-M', 'gh-pages']);
run(['remote', 'add', 'origin', `https://github.com/${repository}.git`]);
run(['push', '--force', 'origin', 'gh-pages']);

console.log(`\nPublished to https://github.com/${repository}/tree/gh-pages`);
