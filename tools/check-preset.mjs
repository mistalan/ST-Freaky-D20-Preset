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
const themeGuideId = '01a138a1-2123-7003-b96d-6930f2335bfe';
const npcTrackingId = '01a1d1f7-6958-7000-b6d4-d0233d13999e';
const rigidRulesId = '01a138a1-2123-7006-97e9-8310313533d3';
const languageId = '35be7b21-558e-4e46-9406-01a5c1be3bb4';
const languageSelector = '{{getvar::sfwVoice_{{getvar::sfwLanguage}}}}';
const statesId = '01a138a1-2123-7027-a6e6-2b54afa6bcb4';
const chatChoices = new Map([
    ['sfwProfile', ['standard', 'lite']],
    ['sfwAtlas', ['full', 'off']],
    ['sfwLength', ['compact', 'standard', 'extended']],
    ['sfwVent', ['normal', 'compact']],
    ['sfwEpisodes', ['enabled', 'disabled']],
    ['sfwHints', ['enabled', 'disabled']],
]);
// The six styles also have matching palettes. Vexa's older style names still work.
const styles = ['Velvet', 'Witchlight', 'Afterglow', 'Scrapbook', 'Undertow', 'Signal'];
const globalChoices = new Map([
    ['frankenSIM.mainTheme', [...styles, 'Catppuccin Latte', 'Catppuccin Frappé', 'Catppuccin Frappe',
        'Catppuccin Macchiato', 'Catppuccin Mocha', 'Nord', 'Dracula', 'Sola', 'Tokyo Night', 'custom']],
    ['frankenSIM.mainStyle', [...styles, 'Fluent', 'IDE Inspector', 'Material', 'Carbon', 'Field Dossier', 'Tactical HUD']],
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

// Each language has one literal, chat-local profile before the shared rules.
const guide = prompts.get(languageId)?.content;
assert(guide, 'Missing Language & Voice');
const profiles = new Set();
const languageBody = guide.replace(/\{\{setvar::sfwVoice_([a-z]+)::([^{}]+)\}\}\{\{trim\}\}/g, (macro, code, body) => {
    assert(!profiles.has(code), 'Duplicate language profile: ' + code);
    const profile = /^<custom lang="([a-z]+)">([\s\S]+)<\/custom>$/.exec(body);
    assert(profile?.[1] === code && profile[2].trim() && !body.includes('::'), 'Invalid language profile: ' + code);
    assert(guide.indexOf(macro) < guide.indexOf('<language>'), 'Late language profile: ' + code);
    profiles.add(code);
    return '';
}).trim();
assert(profiles.has('de') && profiles.has('en'), 'Both German and English profiles are required');
assert(languageBody.startsWith('<language>') && languageBody.endsWith('</language>') &&
    languageBody.split(languageSelector).length === 2 && !/<\/?custom\b|\{\{/.test(languageBody.replace(languageSelector, '')),
    'Expected shared language rules with one profile selector');
chatChoices.set('sfwLanguage', [...profiles]);
const settingNames = new Set([...chatChoices.keys(), ...globalChoices.keys()]);
const profileReads = [...profiles].map(code => '{{getvar::sfwVoice_' + code + '}}').join('');

const variables = new Set();
const active = new Map();
const trackingUses = new Map([['dualPairTracking', []], ['dualDamTracking', []]]);
for (const [id, entry] of order) {
    const prompt = prompts.get(id);
    assert(prompt, 'Undefined prompt: ' + id);
    assert.equal(typeof entry.enabled, 'boolean', 'Missing toggle: ' + id);
    assert.equal(prompt.enabled, entry.enabled, 'Conflicting toggle: ' + prompt.name);
    assert.doesNotMatch(prompt.name, /Bereinigt\s+\d+\s+\(leer\)/i);
    if (entry.enabled) active.set(id, prompt);
    // Theme globals are read by display regex rules and checked separately below.
    // Expand the nested lookup into all possible literal reads for the order check.
    const content = id === languageId
        ? prompt.content.replace(languageSelector, '{{getvar::sfwLanguage}}' + profileReads)
        : prompt.content;
    for (const [, action, name] of content.matchAll(/\{\{(setvar|getvar)::([^}:]+)(?:::|\}\})/gi)) {
        const op = action.toLowerCase();
        trackingUses.get(name)?.push([id, op]);
        if (!entry.enabled) continue;
        if (op === 'setvar') variables.add(name);
        else assert(variables.has(name), 'Uninitialized variable in ' + prompt.name + ': ' + name);
    }
}
for (const id of markers) assert(active.get(id)?.marker, 'Missing or disabled marker: ' + id);
assert(active.has(languageId) && active.get(rigidRulesId)?.content.includes('{{getvar::sfwLanguage}}'),
    'Rigid Rules and Language & Voice must use the play language');
const enabledText = [...active.values()].map(p => p.content).join('\n');
assert(!enabledText.includes('fn:german_prose'), 'Obsolete German-only language check');
assert.equal(enabledText.match(/^<fn:language_prose>$/gm)?.length, 1, 'Expected one language check');
assert.equal(enabledText.match(/^<\/fn:language_prose>$/gm)?.length, 1, 'Unclosed language check');
assert.equal(enabledText.match(/➤ <fn:language_prose>/g)?.length, 1, 'Missing or repeated language check call');

// Keep editable settings separate from runtime initialization and out of the model text.
assert.deepEqual([...order.keys()].slice(1, 4), [settingsId, systemVarsId, themeGuideId],
    'Expected User Settings, System Vars and the theme guide after Config');
assert(active.has(settingsId) && active.has(systemVarsId), 'Both configuration prompts must be enabled');
for (const id of [settingsId, systemVarsId, themeGuideId]) {
    assert.doesNotMatch(prompts.get(id).content, /\{\{\/\/\s*\}\}/, 'Empty macro comment in ' + prompts.get(id).name);
}
const withoutComments = text => text.replace(/\{\{\/\/[^{}]*\}\}|\{\{trim\}\}/g, '');
assert.equal(withoutComments(prompts.get(themeGuideId).content).trim(), '', 'The theme guide must be comment-only');
const settings = withoutComments(active.get(settingsId).content);
const assigned = new Set();
for (const line of settings.split('\n').map(s => s.trim()).filter(Boolean)) {
    const match = /^\{\{(setvar|setglobalvar)::([\w.]+)::([^{}:]+)\}\}$/.exec(line);
    assert(match, 'Expected one setting per line in User Settings');
    const [, action, name, value] = match;
    const options = (action === 'setvar' ? chatChoices : globalChoices).get(name);
    assert(options, 'Unexpected setting or scope: ' + name);
    assert(options.includes(value), 'Unsupported value for ' + name + ': ' + value);
    assert(!assigned.has(name), 'Duplicate setting: ' + name);
    assigned.add(name);
}
assert.deepEqual(assigned, settingNames, 'Missing user setting');
for (const [id, prompt] of prompts) {
    if (id === settingsId) continue;
    for (const [, name] of prompt.content.matchAll(/\{\{set(?:global)?var::([^}:]+)::/gi)) {
        assert(!settingNames.has(name), 'Setting overwritten in ' + prompt.name + ': ' + name);
    }
}

// The optional tracking prompt is off by default. Check its wiring even when skipped.
assert(prompts.has(npcTrackingId), 'Missing NPC tracking prompt');
const template = active.get(statesId)?.content;
assert(template, 'Missing active Internal States template');
const tracking = withoutComments(prompts.get(npcTrackingId).content);
for (const [slot, section, arrow] of [['dualPairTracking', 'pair', '↔'], ['dualDamTracking', 'dam', '→']]) {
    const setter = '{{setvar::' + slot + '::';
    const getter = '{{getvar::' + slot + '}}';
    assert.deepEqual(trackingUses.get(slot), [[systemVarsId, 'setvar'], [npcTrackingId, 'setvar'], [statesId, 'getvar']],
        'Expected exactly one reset, optional assignment and template read in order: ' + slot);
    assert(active.get(systemVarsId).content.includes(setter + '{{noop}}}}'), 'Missing empty reset: ' + slot);
    const line = tracking.split('\n').find(s => s.trim().startsWith(setter));
    assert(line?.includes('NPC' + arrow + '{{user}}') && line.includes('NPC' + arrow + 'NPC') && line.endsWith('}}'),
        'Invalid tracking directions or missing assignment: ' + slot);
    const start = template.indexOf('<state:' + section + '>');
    const end = template.indexOf('</state:' + section + '>', start);
    assert(start >= 0 && end > start && template.slice(start, end).includes(getter), 'Misplaced slot: ' + slot);
}

const scripts = byId(preset.extensions.regex_scripts, 'id', 'Regex');
assert.equal(scripts.size, 143, 'Inspect changes to the Vexa v1 regex pack');
const patterns = new Map();
for (const rule of scripts.values()) {
    const match = /^\/(.*)\/([a-z]*)$/s.exec(rule.findRegex);
    assert(match, 'Expected a regex literal: ' + rule.scriptName);
    try {
        patterns.set(rule.id, new RegExp(match[1], match[2]));
    } catch (error) {
        throw new Error('Invalid regex in ' + rule.scriptName, { cause: error });
    }
}
// Both the loading indicator and the completed panel must use the same global keys.
const world = '<internal_states><state:world><ct>1</ct><loc>Hall</loc><time>12:00</time><weather>Rain</weather></state:world>';
for (const [id, input] of [
    ['853dc65e-a67f-5859-96e4-0a6714bae950', world],
    ['f053e22c-389d-5ce2-a7ed-ab054e877bac', world + '<state:vent></state:vent></internal_states>'],
]) {
    const rule = scripts.get(id);
    assert(rule?.markdownOnly && !rule.disabled && rule.placement.includes(2), 'Missing active display rule: ' + id);
    const panel = input.replace(patterns.get(id), rule.replaceString);
    assert(panel.includes('data-ist-theme="{{getglobalvar::frankenSIM.mainTheme}}"'), rule.scriptName + ': missing theme');
    assert(panel.includes('data-ist-style="{{getglobalvar::frankenSIM.mainStyle}}"'), rule.scriptName + ': missing style');
}
const vent = scripts.get('49a4384a-7737-59e7-9b80-18b0d25cf6f6');
assert(vent?.promptOnly && !vent.disabled && vent.placement.includes(2),
    'Vent cleanup must be active on assistant messages in the prompt');
const sample = 'scene<state:vent><vent>temporary</vent></state:vent>notes';
const cleaned = sample.replace(patterns.get(vent.id), vent.replaceString);
assert.equal(cleaned, 'scene<state:vent><vent></vent></state:vent>notes');
console.log('OK: %d definitions, %d active incl. %d markers, %d settings, %d regex rules. Language, NPC tracking, theme and Vent checks passed.',
    prompts.size, active.size, markers.length, assigned.size, scripts.size);
