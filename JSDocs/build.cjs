/**
 * @file Builds both JSDoc sites in a staging directory before publishing fresh output.
 */
const { execFileSync } = require('node:child_process');
const { existsSync, mkdirSync, mkdtempSync, renameSync, rmSync } = require('node:fs');
const { join, resolve } = require('node:path');

const root = resolve(__dirname, '..');
const output = join(__dirname, 'generated');
const areas = ['backend', 'frontend'];
const stage = mkdtempSync(join(__dirname, '.jsdoc-build-'));
const backups = [];
let preserveStage = false;

try {
    for (const area of areas) {
        execFileSync(process.execPath, [
            require.resolve('jsdoc/jsdoc.js'),
            '--configure', join(__dirname, `jsdoc.${area}.json`),
            '--readme', join(__dirname, `${area}-docs-home.md`),
            '--destination', join(stage, area),
        ], { cwd: root, stdio: 'inherit' });
        if (!existsSync(join(stage, area, 'index.html'))) {
            throw new Error(`JSDoc did not generate the ${area} homepage.`);
        }
    }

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
    if (!preserveStage) rmSync(stage, { recursive: true, force: true });
}
