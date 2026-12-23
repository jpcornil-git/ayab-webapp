import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const PLACEHOLDER = '__APP_VERSION__';
const TARGET_FILE = resolve('dist/app.js');

function getGitVersion() {
    try {
        return execSync('git describe --tags --always --dirty', {
            encoding: 'utf8',
            stdio: ['ignore', 'pipe', 'ignore'],
        }).trim();
    } catch {
        return 'unknown';
    }
}

function escapeForStringLiteral(value) {
    return JSON.stringify(value).slice(1, -1).replaceAll("'", "\\'");
}

const version = getGitVersion();
const content = readFileSync(TARGET_FILE, 'utf8');

if (!content.includes(PLACEHOLDER)) {
    throw new Error(`Placeholder "${PLACEHOLDER}" not found in ${TARGET_FILE}`);
}

const updated = content.replaceAll(PLACEHOLDER, escapeForStringLiteral(version));
writeFileSync(TARGET_FILE, updated, 'utf8');
console.log(`Injected app version: ${version}`);
