// Offline fixtures for the optional Memory Books files. No ST profile is opened.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const json = name => JSON.parse(readFileSync(new URL('../extras/memory-books/' + name, import.meta.url), 'utf8'));
const filter = json('Pixel-STMB-Filter.json');
assert.equal(filter.disabled, true);
assert.equal(filter.promptOnly, true);
assert.deepEqual(filter.placement, [1]);
assert.equal(filter.substituteRegex, 0);
assert.equal(filter.replaceString, '');
const [, pattern, flags] = /^\/(.*)\/([a-z]+)$/.exec(filter.findRegex);
const remove = text => text.replace(new RegExp(pattern, flags), filter.replaceString);
const gfx = '<!-- GFX_START --><postcard>Meer</postcard><!-- GFX_END -->';
const state = '<internal_states>\n<state:world>HIDDEN</state:world>\n</internal_states>';
const wrapped = '<!-- GFX_START -->\n' + state + '\n<!-- GFX_END -->';
const fixtures = [
    wrapped, state, '<internal_states>HIDDEN', '<state:world>HIDDEN',
    '<internal_states>HIDDEN<!-- GFX_END -->', '<INTERNAL_STATES>HIDDEN</INTERNAL_STATES>',
    wrapped.slice(0, -50) + 'HIDDEN',
    '<internal_states>\nHIDDEN\nAlex hat den Brief erneut vorgelesen: HIDDEN | V:EVIDENCE</internal_states>',
];
let cases = 0;
for (const block of fixtures) {
    for (const boundary of ['[12] Robin: Yes', 'Alex: Ja', 'Éva van der Meer: Ja', '=== END SCENE ===', '']) {
        const input = gfx + '\nFine.\n' + block + (boundary ? '\n' + boundary : '');
        const filtered = remove(input);
        assert.equal(filtered.trimEnd(), gfx + '\nFine.' + (boundary ? '\n\n' + boundary : ''));
        assert.equal(remove(filtered), filtered);
        cases++;
    }
}
assert.equal(remove(gfx), gfx);
assert.equal(remove('A' + state + 'B' + wrapped + 'C'), 'ABC');
for (const language of ['de', 'en']) {
    const doc = json('Pixel-STMB-Keepsakes.' + language + '.json');
    assert.equal(doc.version, 2);
    const key = 'pixel-keepsakes-' + language;
    assert.deepEqual(Object.keys(doc.prompts), [key]);
    const entry = doc.prompts[key];
    assert.equal(entry.key, key);
    assert.equal(entry.enabled, false);
    assert.deepEqual(entry.triggers, { onAfterMemory: { enabled: true } });
    assert.equal(entry.settings.additionalContext.enabled, false);
    assert.equal(entry.settings.lorebook.preventRecursion, true);
    assert.equal(entry.settings.lorebook.constVectMode, 'blue');
    assert.match(entry.prompt, /PRIOR ENTRY/);
    assert(!entry.prompt.includes('{{'));
}
console.log('OK:', cases, 'state boundaries, adjacent blocks, unrelated GFX and two opt-in side prompts.');
