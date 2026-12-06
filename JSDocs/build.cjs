/**
 * @file Builds both JSDoc sites in a staging directory before publishing fresh output.
 */
const { execFileSync } = require('node:child_process');
const { existsSync, mkdirSync, mkdtempSync, renameSync, rmSync } = require('node:fs');
const { join, resolve } = require('node:path');

// Repo root; JSDoc runs from here so the source paths in the jsdoc.*.json configs resolve.
const root = resolve(__dirname, '..');
// Final, published location of the docs.
const output = join(__dirname, 'generated');
// Each area has its own jsdoc.<area>.json config and <area>-docs-home.md homepage.
const areas = ['backend', 'frontend'];
// Temporary staging folder (inside JSDocs/ so renames stay on the same filesystem).
// Docs are built here first so a failed build never touches `generated/`.
const stage = mkdtempSync(join(__dirname, '.jsdoc-build-'));
// Tracks each folder swap so it can be undone if something fails.
const backups = [];
// Set when rollback fails, so the backups in `stage` aren't deleted.
let preserveStage = false;

try {
    // Phase 1: generate each site into the staging folder.
    for (const area of areas) {
        execFileSync(process.execPath, [
            require.resolve('jsdoc/jsdoc.js'),
            '--configure', join(__dirname, `jsdoc.${area}.json`),
            '--readme', join(__dirname, `${area}-docs-home.md`),
            '--destination', join(stage, area),
        ], { cwd: root, stdio: 'inherit' });
        // JSDoc can exit successfully yet produce nothing; treat a missing homepage as failure.
        if (!existsSync(join(stage, area, 'index.html'))) {
            throw new Error(`JSDoc did not generate the ${area} homepage.`);
        }
    }

    // Phase 2: both builds succeeded, so swap them into `generated/`.
    // The old version is moved aside as a backup rather than deleted.
    mkdirSync(output, { recursive: true });
    for (const area of areas) {
        const destination = join(output, area);
        const backup = join(stage, `previous-${area}`);
        if (existsSync(destination)) renameSync(destination, backup);
        const change = { destination, backup, installed: false };
        backups.push(change);
        renameSync(join(stage, area), destination);
        change.installed = true;
    }
} catch (error) {
    // Rollback: remove any newly installed folder and restore its backup,
    // newest first, so `generated/` returns to its previous state.
    try {
        for (const { destination, backup, installed } of backups.reverse()) {
            if (installed) rmSync(destination, { recursive: true, force: true });
            if (existsSync(backup)) renameSync(backup, destination);
        }
    } catch (rollbackError) {
        preserveStage = true;
        throw new AggregateError([error, rollbackError], `JSDoc rollback failed. Backups remain in ${stage}.`);
    }
    throw error;
} finally {
    // Remove staging (and the now-unneeded backups) unless a rollback failed.
    if (!preserveStage) rmSync(stage, { recursive: true, force: true });
}
