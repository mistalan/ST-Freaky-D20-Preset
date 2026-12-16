// Exports an independent Chat Completion preset. Never accesses a live profile.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { strict as assert } from 'node:assert';

const args = process.argv.slice(2);
if (args.length > 1 || !['--check', '--write'].includes(args[0])) {
    throw new Error('Use --check to compare or --write to refresh the local snapshot.');
}
const source = new URL('../presets/Vexa-SFW-Dev.json', import.meta.url);
const target = new URL('../presets/Vexa-Pixel-Alpha.json', import.meta.url);
const preset = JSON.parse(readFileSync(source, 'utf8'));
assert.equal(preset.name, 'Vexa-SFW-Dev');
preset.name = 'Vexa-Pixel-Alpha';
if (args[0] === '--write') {
    writeFileSync(target, JSON.stringify(preset, null, 2) + '\n', 'utf8');
}
const bytes = readFileSync(target);
assert.deepEqual(JSON.parse(bytes.toString('utf8')), preset,
    'Alpha differs from the current development preset. Review changes before --write.');
console.log(preset.name, preset.prompts.length, 'entries,', preset.extensions.regex_scripts.length, 'regex rules');
console.log('SHA-256', createHash('sha256').update(bytes).digest('hex'));
