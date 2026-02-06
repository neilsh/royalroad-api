import { readFileSync } from 'node:fs';

const HOST_NAME = 'www.royalroad.com';

let cachedVersion: string | null = null;

/**
 * Get the version read from package.json.
 */
export function getVersion() {
    if (cachedVersion !== null) {
        return cachedVersion;
    }

    try {
        const { version } = JSON.parse(readFileSync('./package.json', 'utf8'));
        cachedVersion = version;
        return cachedVersion;
    } catch (err: unknown) {
        cachedVersion = '0.0.0';
        return cachedVersion;
    }
}

/**
 * Get the base address with prepended protocol.
 */
export function getBaseAddress() {
    return 'https://' + HOST_NAME;
}

/**
 * Return the user agent sent along with every request, containing name
 * and version.
 */
export function getUserAgent() {
    return `royalroad-api@${getVersion()}:github.com/fs-c/royalroad-api`;
}
