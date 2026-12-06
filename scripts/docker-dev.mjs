import { spawn } from 'node:child_process';

const composeArgs = ['compose', '-f', 'infra/compose.dev.yaml'];
const forwardedArgs = process.argv.slice(2);

function runDocker(args) {
    return new Promise((resolve, reject) => {
        const child = spawn('docker', args, { stdio: 'inherit' });
        child.once('error', reject);
        child.once('close', (code, signal) => {
            if (code === 0) {
                resolve();
                return;
            }
            reject(new Error(signal
                ? `docker ${args.join(' ')} terminated by ${signal}.`
                : `docker ${args.join(' ')} exited with code ${code}.`));
        });
    });
}

try {
    await runDocker([...composeArgs, 'up', '-d', ...forwardedArgs]);

    if (forwardedArgs.includes('--build')) {
        await runDocker([...composeArgs, 'exec', '-T', 'backend', 'npm', 'run', 'dynamodb:init:local']);
        await runDocker([...composeArgs, 'exec', '-T', 'backend', 'npm', 'run', 'dynamodb:seed:local']);
    }
} catch (error) {
    console.error(`Docker dev failed: ${error.message}`);
    process.exitCode = 1;
}
