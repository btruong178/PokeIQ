/**
 * @file Opens a generated JSDoc homepage (frontend or backend) in the default browser.
 */
const { spawn } = require('node:child_process');
const { existsSync } = require('node:fs');
const { join } = require('node:path');

// Areas passed on the command line (e.g. `frontend`); default to both sites.
const areas = process.argv.slice(2);
const targets = areas.length ? areas : ['frontend', 'backend'];

// Per-OS command that opens a file in its default app (the browser for .html).
const openers = {
    darwin: (file) => ['open', [file]],
    // `start` is a cmd built-in; the empty "" is the window title it expects first.
    win32: (file) => ['cmd', ['/c', 'start', '""', file]],
    linux: (file) => ['xdg-open', [file]],
};
// Other Unix-like systems fall back to the Linux command.
const opener = openers[process.platform] ?? openers.linux;

for (const area of targets) {
    const file = join(__dirname, 'generated', area, 'index.html');
    // Reject unknown areas and docs that haven't been generated yet, but keep going for the rest.
    if (!['frontend', 'backend'].includes(area) || !existsSync(file)) {
        console.error(`No generated ${area} docs found. Run "npm run jsdocs" first.`);
        process.exitCode = 1;
        continue;
    }
    const [command, args] = opener(file);
    // Detached and unref'd so this script exits without waiting for the browser.
    spawn(command, args, { stdio: 'ignore', detached: true }).unref();
}
