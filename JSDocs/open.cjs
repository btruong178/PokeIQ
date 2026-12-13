/** @file Opens the generated JSDoc homepage with the system browser launcher. */
const { execFileSync } = require('node:child_process');
const { join } = require('node:path');
const { pathToFileURL } = require('node:url');

const homepage = pathToFileURL(join(__dirname, 'generated', 'frontend', 'index.html')).href;
const launchers = {
    darwin: ['open', homepage],
    win32: ['rundll32.exe', 'url.dll,FileProtocolHandler', homepage],
};
const [command, ...args] = launchers[process.platform] ?? ['xdg-open', homepage];

try {
    execFileSync(command, args, { stdio: 'inherit' });
} catch {
    console.error(`Could not open the browser. Open the generated documentation at ${homepage}`);
    process.exitCode = 1;
}
