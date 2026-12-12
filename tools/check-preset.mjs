// Run with Node.js. The check never contacts a provider or writes to SillyTavern.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const file = process.argv[2] ?? new URL('../presets/Vexa-SFW-Dev.json', import.meta.url);
const preset = JSON.parse(readFileSync(file, 'utf8'));
const markers = [
    'worldInfoBefore', 'personaDescription', 'charDescription', 'charPersonality',
    'scenario', 'worldInfoAfter', 'dialogueExamples', 'chatHistory',
];
const settingsId = 'a19fe004-11be-4822-bb18-fb69e369f464';
const systemVarsId = '01a138a1-2123-7002-9d45-11da92d981d2';
const choices = new Map([
    ['sfwLanguage', ['de', 'en']],
    ['sfwProfile', ['standard', 'lite']],
    ['sfwAtlas', ['full', 'off']], // Minimal requires the future runtime.
    ['sfwLength', ['compact', 'standard', 'extended']],
    ['sfwVent', ['normal', 'compact']],
    ['sfwEpisodes', ['enabled', 'disabled']],
    ['sfwHints', ['enabled', 'disabled']],
]);

function byId(entries, key, label) {
    const result = new Map();
    for (const entry of entries) {
        const id = entry[key];
        assert(typeof id === 'string' && id.trim(), label + ' has an empty ID');
        assert(!result.has(id), label + ' has a duplicate ID: ' + id);
        result.set(id, entry);
    }
    return result;
}

// A shareable full preset must not accidentally become a connection profile.
for (const key of Object.keys(preset)) {
    assert(!/^(?:custom_|reverse_proxy|proxy_password|chat_completion_source|api_key)|_api_key$/i.test(key),
        'Connection field in preset: ' + key);
}
assert.deepEqual(preset.prompt_order.map(group => group.character_id), [100001],
    'Expected the global SillyTavern prompt order');
const prompts = byId(preset.prompts, 'identifier', 'Prompt');
const order = byId(preset.prompt_order[0].order, 'identifier', 'Order');
assert.equal(order.size, prompts.size, 'Definitions and order differ in size');
const variables = new Set();
const active = new Map();
for (const [id, entry] of order) {
    const prompt = prompts.get(id);
    assert(prompt, 'Undefined prompt: ' + id);
    assert.equal(typeof entry.enabled, 'boolean', 'Missing toggle: ' + id);
    assert.equal(prompt.enabled, entry.enabled, 'Conflicting toggle: ' + prompt.name);
    assert.doesNotMatch(prompt.name, /Bereinigt\s+\d+\s+\(leer\)/i);
    if (!entry.enabled) continue;
    active.set(id, prompt);
    // Only check literal chat variables. External global theme settings are separate.
    for (const [, action, name] of prompt.content.matchAll(/\{\{(setvar|getvar)::([^}:]+)(?:::|\}\})/gi)) {
        if (action.toLowerCase() === 'setvar') variables.add(name);
        else assert(variables.has(name), 'Uninitialized variable in ' + prompt.name + ': ' + name);
    }
}
for (const id of markers) assert(active.get(id)?.marker, 'Missing or disabled marker: ' + id);

// Keep editable settings separate from runtime initialization and out of the model text.
assert.deepEqual([...order.keys()].slice(1, 3), [settingsId, systemVarsId],
    'User Settings must follow Config and precede System Vars');
assert(active.has(settingsId) && active.has(systemVarsId), 'Both configuration prompts must be enabled');
for (const id of [settingsId, systemVarsId]) {
    assert.doesNotMatch(active.get(id).content, /\{\{\/\/\s*\}\}/, 'Empty macro comment in ' + active.get(id).name);
}
const settings = active.get(settingsId).content.replace(/\{\{\/\/[^{}]*\}\}|\{\{trim\}\}/g, '');
const assigned = new Set();
for (const line of settings.split('\n').map(s => s.trim()).filter(Boolean)) {
    const match = /^\{\{setvar::(\w+)::(\w+)\}\}$/.exec(line);
    assert(match, 'Expected one local setting per line in User Settings');
    const [, name, value] = match;
    assert(choices.get(name)?.includes(value), 'Unsupported setting or value: ' + name);
    assert(!assigned.has(name), 'Duplicate setting: ' + name);
    assigned.add(name);
}
assert.deepEqual(assigned, new Set(choices.keys()), 'Missing user setting');
for (const [id, prompt] of prompts) {
    if (id === settingsId) continue;
    for (const [, name] of prompt.content.matchAll(/\{\{setvar::([^}:]+)::/gi)) {
        assert(!choices.has(name), 'Setting overwritten in ' + prompt.name + ': ' + name);
    }
}

const scripts = byId(preset.extensions.regex_scripts, 'id', 'Regex');
assert.equal(scripts.size, 143, 'Inspect changes to the Vexa v1 regex pack');
for (const rule of scripts.values()) {
    const match = /^\/(.*)\/([a-z]*)$/s.exec(rule.findRegex);
    assert(match, 'Expected a regex literal: ' + rule.scriptName);
    try {
        new RegExp(match[1], match[2]);
    } catch (error) {
        throw new Error('Invalid regex in ' + rule.scriptName, { cause: error });
    }
}
const vent = scripts.get('49a4384a-7737-59e7-9b80-18b0d25cf6f6');
assert(vent?.promptOnly && !vent.disabled && vent.placement.includes(2),
    'Vent cleanup must be active on assistant messages in the prompt');
const pattern = vent.findRegex;
const end = pattern.lastIndexOf('/');
const sample = 'scene<state:vent><vent>temporary</vent></state:vent>notes';
const cleaned = sample.replace(new RegExp(pattern.slice(1, end), pattern.slice(end + 1)), vent.replaceString);
assert.equal(cleaned, 'scene<state:vent><vent></vent></state:vent>notes');
console.log('OK: %d definitions, %d active incl. %d markers, %d settings, %d regex rules. Vent check passed.',
    prompts.size, active.size, markers.length, assigned.size, scripts.size);
