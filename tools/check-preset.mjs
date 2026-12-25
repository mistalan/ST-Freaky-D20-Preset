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
const povId = '01a138a1-2123-7007-aed2-eb6e8a323711';
const firstTurnId = '01a138a1-2123-7005-83bc-9db829137f4a';
const npcCreationId = '01a138a1-2123-7009-8881-1a7b970515d1';
const fidelityId = '01a1af3c-9889-7000-8f72-455dee49753e';
const backgroundId = 'ee6dc341-3af8-4ccc-a4bc-986894df5581';
const bootId = '01a138a1-2123-7035-bc48-3003c00f10c4';
const combatId = '01a138a1-2123-700f-8ce4-757c0a001c8f';
const headerId = '01a138a1-2123-7014-b64f-85ac1ee60d49';
const helperId = '01a138a1-2123-7038-8207-f5c2fc795f6d';
const worldTurnsId = '01a138a1-2123-7015-a1d0-c286a9cd11e1';
const worldSimId = '01a19f3b-6560-7000-8e3d-8e4ec8ad866f';
const dndId = '01a138a1-2123-7026-a69a-aa140b961fdd';
const mechanicsId = '01a138a1-2123-7036-b552-8bf36d3eb226';
const routerId = '01a138a1-2123-7037-9ee4-b577bcac95d3';
const diceId = '01a138a1-2123-7034-85b4-ef6bd8f5014c';
const pacingId = '01a1bd0f-d6af-7000-b1b2-73bc78f9e34d';
const vocabId = '01a138a1-2123-700d-a73a-6c980c196cfc';
const gfxId = '01a138a1-2123-701c-a799-50e7c3147ecb';
const lengthId = '01a138a1-2123-700e-8fbb-227d2868d8ff';
const lintId = '01a1b855-924b-7000-9dd8-86ea3e1b3d5f';
const tailId = '01a138a1-2123-703a-a835-3fbb29fd60db';
const languageId = '35be7b21-558e-4e46-9406-01a5c1be3bb4';
const paceOptions = ['auto', 'extra_slow', 'slow', 'flow', 'push'];
const atlasId = '01a1432f-0c7e-7000-a1a6-cf93f9b34dd8';
const statesId = '01a138a1-2123-7027-a6e6-2b54afa6bcb4';
const chatChoices = new Map([
    ['sfwPacing', paceOptions],
    ['sfwImages', ['off', 'requested', 'suggest', 'auto']],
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
assert.equal(preset.openai_max_tokens, 12288, 'Check the response cap for profile compatibility');
assert(preset.openai_max_context > preset.openai_max_tokens);
const prompts = byId(preset.prompts, 'identifier', 'Prompt');
const order = byId(preset.prompt_order[0].order, 'identifier', 'Order');
assert.equal(order.size, prompts.size, 'Definitions and order differ in size');

// Check the profiles stored ahead of the common instructions. For the ordering
// check below, expand each nested selector into all its possible literal reads.
const profileLookups = new Map();
function readProfiles(id, setting, prefix, tag, pattern) {
    const source = prompts.get(id)?.content;
    assert(source, 'Missing module for ' + setting);
    const selector = '{{getvar::' + prefix + '{{getvar::' + setting + '}}}}';
    const profiles = new Map();
    const common = source.replace(pattern, (macro, code, body) => {
        assert(!profiles.has(code), 'Duplicate profile: ' + prefix + code);
        assert(body.trim() && !body.includes('::'), 'Invalid profile: ' + prefix + code);
        assert(source.indexOf(macro) < source.indexOf('<' + tag + '>'), 'Late profile: ' + prefix + code);
        profiles.set(code, body);
        return '';
    }).trim();
    assert(common.startsWith('<' + tag + '>\n') && common.endsWith('</' + tag + '>') &&
        common.split(selector).length === 2 && !/\{\{|<\/?custom\b/.test(common.replace(selector, '')),
        'Expected shared rules with one profile selector: ' + setting);
    const reads = [...profiles.keys()].map(code => '{{getvar::' + prefix + code + '}}').join('');
    profileLookups.set(id, { selector, reads: '{{getvar::' + setting + '}}' + reads });
    return profiles;
}
const voices = readProfiles(languageId, 'sfwLanguage', 'sfwVoice_', 'language',
    /\{\{setvar::sfwVoice_([a-z]+)::([^{}]+)\}\}\{\{trim\}\}/g);
assert(voices.has('de') && voices.has('en'), 'Both German and English profiles are required');
for (const [code, body] of voices) {
    const profile = /^<custom lang="([a-z]+)">([\s\S]+)<\/custom>$/.exec(body);
    assert(profile?.[1] === code && profile[2].trim(), 'Invalid language profile: ' + code);
}
chatChoices.set('sfwLanguage', [...voices.keys()]);
const headerFormats = readProfiles(headerId, 'sfwLanguage', 'sfwHeader_', 'header',
    /\{\{setvar::sfwHeader_([a-z]+)::([^{}]+)\}\}\{\{trim\}\}/g);
assert.deepEqual(new Set(headerFormats.keys()), new Set(voices.keys()), 'Every language needs a header');
assert.match(headerFormats.get('de'), /HH:MM Uhr.*Wochentag, D\. Monat JJJJ.*°C\]$/);
assert.match(headerFormats.get('en'), /h:mm AM\/PM.*Weekday, Month D, YYYY.*°F\]$/);
const paces = readProfiles(pacingId, 'sfwPacing', 'sfwPace_', 'scene_pacing',
    /\{\{setvar::sfwPace_([a-z_]+)::([^{}]+)\}\}\{\{trim\}\}/g);
assert.deepEqual(new Set(paces.keys()), new Set(paceOptions), 'Missing or unexpected pacing preference');
assert.equal(new Set(paces.values()).size, paceOptions.length, 'Duplicate pacing directions');
const lengths = readProfiles(lengthId, 'sfwLength', 'sfwWords_', 'format',
    /\{\{setvar::sfwWords_([a-z]+)::([^{}]+)\}\}\{\{trim\}\}/g);
assert.deepEqual(new Set(lengths.keys()), new Set(chatChoices.get('sfwLength')), 'Unexpected reply length choices');
assert.equal(new Set(lengths.values()).size, lengths.size, 'Duplicate length directions');
const graphics = readProfiles(gfxId, 'sfwProfile', 'sfwGfx_', 'gfx',
    /\{\{setvar::sfwGfx_([a-z]+)::([^{}]+)\}\}\{\{trim\}\}/g);
assert.deepEqual(new Set(graphics.keys()), new Set(chatChoices.get('sfwProfile')));
assert.match(graphics.get('standard'), /ART_START[\s\S]*ART_END[\s\S]*<vexa_trophy/);
assert.doesNotMatch(graphics.get('lite'), /ART_START|<vexa_trophy/);
assert.match(prompts.get(gfxId).content, /<gfx>[\s\S]*<vexa_action title=/);
const settingNames = new Set([...chatChoices.keys(), ...globalChoices.keys()]);

const variables = new Set();
const active = new Map();
const slotUses = new Map([
    'dualPairTracking', 'dualDamTracking', 'userDiceCall', 'npcDiceCall',
    'worldSimCall', 'combatCall', 'd&dRolls', 'worldSimRolls',
].map(name => [name, []]));
for (const [id, entry] of order) {
    const prompt = prompts.get(id);
    assert(prompt, 'Undefined prompt: ' + id);
    assert.equal(typeof entry.enabled, 'boolean', 'Missing toggle: ' + id);
    assert.equal(prompt.enabled, entry.enabled, 'Conflicting toggle: ' + prompt.name);
    assert.doesNotMatch(prompt.name, /Bereinigt\s+\d+\s+\(leer\)/i);
    if (entry.enabled) active.set(id, prompt);
    // Theme globals are read by display regex rules and checked separately below.
    const lookup = profileLookups.get(id);
    const content = lookup ? prompt.content.replace(lookup.selector, lookup.reads) : prompt.content;
    for (const [, action, name] of content.matchAll(/\{\{(setvar|getvar)::([^}:]+)(?:::|\}\})/gi)) {
        const op = action.toLowerCase();
        slotUses.get(name)?.push([id, op]);
        if (!entry.enabled) continue;
        if (op === 'setvar') variables.add(name);
        else assert(variables.has(name), 'Uninitialized variable in ' + prompt.name + ': ' + name);
    }
}
for (const id of markers) assert(active.get(id)?.marker, 'Missing or disabled marker: ' + id);
assert(active.has(languageId) && active.get(rigidRulesId)?.content.includes('{{getvar::sfwLanguage}}'),
    'Rigid Rules and Language & Voice must use the play language');
// SillyTavern filters by generation type before expanding macros. Empty trigger lists match all.
const frozenAlpha = preset.name === 'Vexa-Pixel-Alpha' && preset.extensions.regex_scripts.length === 153;
const playTriggers = ['normal', 'continue', 'impersonate', 'swipe', 'regenerate'];
const fullTurn = ['normal', 'swipe', 'regenerate'];
const pagesId = '01a138a1-2123-7039-8742-d0e6af5aef71';
const startOnly = new Set([worldSimId, dndId, bootId, mechanicsId, routerId, helperId, pagesId, tailId, diceId]);
for (const [id, prompt] of prompts) {
    const expected = markers.includes(id) ? [] : id === backgroundId ? ['quiet']
        : frozenAlpha ? playTriggers : startOnly.has(id) ? fullTurn : [...fullTurn, 'continue'];
    assert.deepEqual(new Set(prompt.injection_trigger ?? []), new Set(expected), 'Wrong generation types: ' + prompt.name);
}
const forTrigger = type => [...active.values()].filter(p =>
    !p.injection_trigger?.length || p.injection_trigger.includes(type));
const quiet = forTrigger('quiet');
assert.deepEqual(quiet.map(p => p.identifier), [...markers, backgroundId], 'Unexpected background prompts');
assert.equal(active.get(backgroundId).role, 'system');
assert.match(active.get(backgroundId).content, /^<background_task>[\s\S]+<\/background_task>$/);
assert.doesNotMatch(quiet.map(p => p.content).join('\n'), /\{\{|<page:/, 'Background preset runs game macros or pages');

const play = forTrigger('normal');
if (!frozenAlpha) {
    for (const type of fullTurn) assert.deepEqual(forTrigger(type).map(p => p.identifier), play.map(p => p.identifier));
    assert.deepEqual(forTrigger('impersonate').map(p => p.identifier), markers);
    assert.match(preset.impersonation_prompt, /unsent.*\{\{user\}\}.*voice.*tense.*only what this character knows.*Preserve secrets.*only the draft/);
    const task = active.get(backgroundId).content;
    assert.match(task, /only the requested source material.*player-facing.*player-accessible.*unrevealed answers and conditional secrets/);
    const resume = forTrigger('continue');
    assert.deepEqual(resume.map(p => p.identifier), play.map(p => p.identifier).filter(id => !startOnly.has(id)));
    assert(resume.some(p => p.identifier === statesId), 'Continuation needs the save template');
    assert.doesNotMatch(resume.map(p => p.content).join('\n'), /^<page:\w+>$|\{\{roll::|^<diceRolls>$/m);
    assert.equal(preset.continue_prefill, false, 'The continuation nudge must run');
    assert.equal(preset.continue_postfix, '', 'Continuation may begin inside an XML tag or word');
    assert.match(preset.continue_nudge_prompt, /exact cutoff.*same turn.*advance time or ct again.*missing suffix.*invent outcomes or roll/);
    for (const [prefix, suffix, expected] of [
        ['<state:wor', 'ld>', '<state:world>'],
        ['<ct>8</ct></state:', 'world>', '<ct>8</ct></state:world>'],
        ['Schlei', 'fe', 'Schleife'],
        ['Sie wartet', ' noch.', 'Sie wartet noch.'],
    ]) assert.equal(prefix + preset.continue_postfix + suffix, expected);
}
// Only the card fields belong inside the character wrapper. Keep persona,
// both world-info slots, examples and history outside it in this order.
const cardStart = play.findIndex(p => p.identifier === 'worldInfoBefore');
assert.deepEqual(play.slice(cardStart, cardStart + 10).map(p => p.marker ? p.identifier : p.content), [
    'worldInfoBefore', 'personaDescription', '<character_card>',
    'charDescription', 'charPersonality', 'scenario', '</character_card>',
    'worldInfoAfter', 'dialogueExamples', 'chatHistory',
], 'The character wrapper must contain only the three card markers');
const enabledText = play.map(p => p.content).join('\n');
const rules = active.get(rigidRulesId).content;
const frame = rules.match(/^<sys>\s*(<pixel>[\s\S]+?<\/pixel>)\s*(?=<request>)/)?.[1];
if (!frozenAlpha) {
    assert.match(enabledText, /<npc_voice>[\s\S]*fictional voice sample for its named speaker’s style only[\s\S]*<\/npc_voice>/);
    assert.equal(preset.new_example_chat_prompt, '[Voice example only. Events here are not shared memories.]',
        'Label each sample separately from the active chat');
    assert.match(rules, /<player_agency>[\s\S]*opening greeting establishes external circumstances.*only if the player adopts them[\s\S]*<\/player_agency>/);
    assert.match(rules, /Scenario = starting context.*cannot start, restart or resolve.*latest valid state supersede opening conditions/);
    assert(frame, 'Open the system prompt with the Pixel premise before request routing');
    assert.match(frame, /The joy of discovery belongs to the player\.[\s\S]*Knowledge is personal\.[\s\S]*Plan ahead\. Stay curious\. Trust the reader\./);
}
for (const trigger of [...playTriggers, 'quiet']) {
    const body = forTrigger(trigger).map(p => p.content).join('\n');
    const wanted = trigger === 'quiet' || trigger === 'impersonate' || frozenAlpha ? 0 : 1;
    assert.equal(body.match(/<pixel>/g)?.length ?? 0, wanted, 'Unexpected Pixel premise for ' + trigger);
    assert.equal(body.match(/<\/pixel>/g)?.length ?? 0, wanted, 'Unbalanced Pixel premise for ' + trigger);
}
assert(active.has(headerId) && rules.includes('T:HH:MM') && !rules.includes('status codes and time format'),
    'Keep technical time locks separate from the localized header');
assert.match(frame ? rules.replace(frame, '') : rules, /^<sys>\s*<request>[\s\S]*OOC alone → PAUSE[\s\S]*\{\{getvar::sfwImages\}\}[\s\S]*GenerateImage[\s\S]*<\/request>/,
    'Missing early OOC or image handling');
assert.match(active.get(bootId)?.content ?? '', /<request> FIRST[\s\S]*<page:boot>[\s\S]*ct=1/);
// An opening NPC needs an agenda and relationship before mechanics can use either.
assert.equal(enabledText.match(/➤ <fn:first_turn_init>/g)?.length, 1, 'Expected one first-turn dispatch');
const boot = active.get(bootId).content;
assert.match(boot, /GAMESTATE:[\s\S]*First PLAY.*no prior state.*➤ <fn:first_turn_init>[\s\S]*⇥ <page:mechanics>/,
    'Initialize only a new game after checking for a save and before mechanics');
assert.match(boot, /On later turns.*<npc_creation>/, 'Missing individual initialization for later arrivals');
const opening = active.get(firstTurnId)?.content ?? '';
assert.match(opening, /<fn:first_turn_init>[\s\S]*key NPCs[\s\S]*<npc_creation>[\s\S]*➤ <fn:atlas>[\s\S]*<\/fn:first_turn_init>/);
assert.doesNotMatch(opening, /per named NPC|render \(not load\) the stairs/i);
const createNPC = active.get(npcCreationId)?.content ?? '';
for (const tag of ['tfdy', 'fontColor', 'matrix', 'dam']) {
    assert(createNPC.includes('<' + tag + '>'), 'Missing NPC setup field: ' + tag);
}
assert.doesNotMatch(enabledText, /\bTDFY\b|<state:offscreen>/, 'Stale emotion or offscreen field name');
assert.doesNotMatch(enabledText, /show your work|reasoning: bullets only|step-by-step pipeline execution/i);
assert(!enabledText.includes('fn:german_prose'), 'Obsolete German-only language check');

// Check the role contract and its call sites. In-story behavior needs playtests.
assert.match(rules, /<player_role>[\s\S]*\{\{user\}\}[\s\S]*\{\{group\}\}[\s\S]*<\/player_role>/);
assert.match(rules, /<request>[\s\S]*<player_agency>[\s\S]*PAUSE[\s\S]*<\/request>/);
for (const tag of ['player_role', 'player_agency', 'consequences']) {
    assert.equal(rules.split('</' + tag + '>').length, 2, 'Expected one definition for ' + tag);
    assert(active.get(bootId).content.includes('<' + tag + '>'), 'Missing role check in boot: ' + tag);
}
// Both optional modules must retain these rules even while switched off.
for (const id of [dndId, worldSimId]) {
    const content = prompts.get(id)?.content;
    assert(content?.includes('<player_agency>') && content.includes('<consequences>'),
        'Missing agency or outcome constraints: ' + id);
}
const consequences = rules.match(/^<consequences>\n([\s\S]+?)\n<\/consequences>$/m)?.[1];
assert(consequences && ['protect', 'keep: alive', 'keep: reachable', 'until'].every(key => consequences.includes(key)),
    'Missing episode protection field in the outcome rules');
assert.doesNotMatch(enabledText, /killable|not protagonist|npc protagonist by default|earned attention or protagonism|confusion = immersion|reader possesses user/i,
    'Legacy protagonist or reader rule');

// Keep sensory access consistent across POV and prose. Check dialogue defaults
// separately from whether a specific NPC has grounds to lie.
assert.equal(enabledText.match(/^<perception>$/gm)?.length, 1, 'Expected one perception policy');
assert.match(rules, /<perception>[\s\S]+telepathy:[\s\S]+<\/perception>/);
for (const tag of ['POV', 'prose']) {
    const body = enabledText.split('<' + tag + '>\n')[1]?.split('</' + tag + '>')[0];
    assert(body?.includes('<perception>'), 'Missing perception reference in ' + tag);
}
assert.doesNotMatch(enabledText, /smell identifies nothing|sound stops at walls|120° (?:FOV|vision)|whisper halves range/i);
assert.doesNotMatch(enabledText, /deception (?:is )?default|default to (?:lie|lying)|honesty earned/i,
    'Obsolete default-to-lie instruction');

// Narration stays fixed across input styles, card examples and language profiles.
const pov = active.get(povId)?.content ?? '';
assert.match(pov, /<POV>[\s\S]*third person limited, present tense[\s\S]*physical sensations[\s\S]*<\/POV>/);
assert.match(pov, /<player_role>[\s\S]*state:thoughts/);
assert.match(pov, /dream during sleep[\s\S]*daydream[\s\S]*<scene_pacing>/);
assert.match(active.get(fidelityId)?.content ?? '', /PRIORITY:.*<POV>[\s\S]*THOUGHT:.*<POV>/);
assert.doesNotMatch(enabledText, /Sensation: 2nd person|No dream narration|Always include on-screen NPCs in this list|one thought\/dialogue|::sfw(?:POV|Tense)\b/i,
    'Legacy POV or mandatory NPC thought instruction');

// An opening cue can be playable without granting the player control over the outcome.
assert.match(rules, /<request>[\s\S]*?scene setup[^\n]*→ PLAY[\s\S]*?<\/request>/);
assert.match(rules, /<player_agency>\n[\s\S]*low-stakes details[\s\S]*consequential decisions[\s\S]*<\/player_agency>/);
assert.match(rules, /OOC request for a VIP lorebook note[^\n]*disclosed facts[^\n]*locked facts/);
assert.match(boot, /STATE_CHECK:.*VIP promotion.*<npc_creation>/);
assert.match(createNPC, /Supporting NPCs need no lorebook entry/);
assert.match(createNPC, /Only VIPs get one small, lasting personal secret unrelated to the plot/);
assert.match(createNPC, /Background people[\s\S]*Supporting NPC:[\s\S]*VIP:[\s\S]*Card co-lead:/);
assert.match(createNPC, /PROMOTION:.*same record/);
assert.match(enabledText, /<agency>\n[\s\S]*neutral or friendly[\s\S]*GROWTH:.*across episodes[\s\S]*<\/agency>/);
assert.match(enabledText, /<npc_voice>\n[\s\S]*?BASELINE: follow <agency>[\s\S]*?<\/npc_voice>/,
    'Legacy forced demeanor or missing agency reference in NPC Voice');
assert.match(enabledText, /<fn:character_fidelity>[\s\S]*?<npc_creation>[\s\S]*?<\/fn:character_fidelity>/);
assert.doesNotMatch(enabledText, /ban compliance|ban checking on user|closeness DEEPENS flaws|BASELINE: cold, guarded|5-7 facets|rotate from last 3 turns|hobbies ×3|charactonym|one pet phrase|avoid when inventing names:/i,
    'Legacy forced demeanor, fixed-depth profile or name restrictions');

// Separate the continuity portrait from details selected for the scene.
assert.equal(enabledText.match(/^<detail>$/gm)?.length, 1, 'Expected one detail policy');
assert.match(rules, /<detail>[\s\S]*?<perception>[\s\S]*?<\/detail>/);
for (const tag of ['npc_creation', 'prose', 'fn:detailsChk']) {
    const body = enabledText.split('<' + tag + '>\n')[1]?.split('</' + tag + '>')[0];
    assert(body?.includes('<detail>'), 'Missing detail reference in ' + tag);
}
assert.doesNotMatch(enabledText, /numeric times spoken banned|fluid top-down prose|one flaw \(crooked tooth|one accessory with history|repeat within 3 turns|at-home NPC at least socks/i,
    'Legacy time ban or compulsory portrait instruction');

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

// Ignore comment examples such as the AetherKit placeholder <fn:x>.
const executable = withoutComments(enabledText).replace(/^[ \t]*\/\/.*$/gm, '');
const functions = new Set([...executable.matchAll(/<\/fn:([\w-]+)>/g)].map(m => m[1]));
for (const [, name] of executable.matchAll(/➤\s*(?:\w+:\s*)?<fn:([\w-]+)\b/g)) {
    assert(functions.has(name), 'Dispatch to missing or disabled function: ' + name);
}
for (const [, name] of executable.matchAll(/\{\{setvar::([^:}]+)::\s*➤\s*<fn:/g)) {
    assert(executable.includes('{{getvar::' + name + '}}'), 'Unused function slot: ' + name);
}

// Check the editable vocabulary separately so custom words never count as style rules.
const vocab = withoutComments(prompts.get(vocabId)?.content ?? '').trim();
const list = /^<banned_vocabulary>\s*([^<>]*)<\/banned_vocabulary>$/.exec(vocab);
assert(list, 'Expected editable word list');
if (!process.argv[2]) assert.equal(list[1].trim(), '', 'The distributed word list should start empty');
const lint = active.get(lintId)?.content ?? '';
const tail = active.get(tailId)?.content ?? '';
assert.match(tail, /<page:output>\s+PLAY only\. Output language: \{\{getvar::sfwLanguage\}\} per <language_priority>[\s\S]*third person, present tense per <POV>/,
    'Restate selected language and viewpoint at the point of output');
assert.match(lint, /<fn:language_prose>[\s\S]*?<banned_vocabulary>[\s\S]*?empty or absent list[\s\S]*?<\/fn:language_prose>/);
assert.doesNotMatch(tail, /arithmetic|banned_vocabulary|use liberally/i, 'Keep word choices and tone rules in their modules');
assert.match(tail, /<page:output>[\s\S]*<format>[\s\S]*<internal_states>[\s\S]*<\/page:output>/);
for (const name of ['violation_loop', 'language_prose', 'timeline_lint', 'structure_lint',
    'tone_lint', 'detailsChk', 'stateLint', 'slopBiasKill']) {
    for (const tag of ['<fn:' + name + '>', '</fn:' + name + '>']) {
        assert(lint.split('\n').includes(tag) && executable.split('\n').filter(line => line === tag).length === 1,
            'Missing or duplicate prose check tag: ' + tag);
    }
    const call = '➤ <fn:' + name + '>';
    assert(tail.includes(call) && executable.split(call).length === 2, 'Expected one tail call: ' + name);
}
const outputLength = active.get(lengthId)?.content ?? '';
assert.match(outputLength, /<format>\n[\s\S]*1–2 → 200–300 \| 3 → 300–400 \| 4\+ → 500–600[\s\S]*No minimum[\s\S]*single word[\s\S]*<scene_pacing>/);
for (const [id, prompt] of active) {
    if (id === vocabId) continue;
    if (id !== lengthId) assert.doesNotMatch(prompt.content, /::sfwWords_|getvar::sfwLength\b/,
        'Keep length selection in Output Length: ' + prompt.name);
    assert.doesNotMatch(withoutComments(prompt.content),
        /9th-grade|Dudebro|R-state\b|hard profanity is the default|For female voices|one or two key elements only|react naturally to 1-2 points|no opening echo|terms banned:/i,
        'Legacy prose or voice constraint in ' + prompt.name);
}
assert.match(executable, /<npc_voice>\n[\s\S]*?<autonomy>[\s\S]*?residualMood[\s\S]*?CHANNEL:.*<perception>[\s\S]*?<\/npc_voice>/);

// The model sees expanded call sites, not the setvar definitions. Check both ends,
// including the empty defaults used after switching a module off in the same chat.
const d20 = '{{roll::1d20}}';
const routeSlots = [
    ['userDiceCall', dndId, mechanicsId, 'user_dice'],
    ['npcDiceCall', dndId, mechanicsId, 'npc_dice'],
    ['worldSimCall', worldSimId, mechanicsId, 'world_sim'],
    ['combatCall', combatId, routerId, 'combat'],
];
function checkSlot(slot, owner, reader, reset, value) {
    assert.deepEqual(slotUses.get(slot), [[systemVarsId, 'setvar'], [owner, 'setvar'], [reader, 'getvar']],
        'Expected one reset, assignment and read in order: ' + slot);
    const setter = '{{setvar::' + slot + '::';
    assert(active.get(systemVarsId).content.includes(setter + reset + '}}'), 'Wrong reset: ' + slot);
    assert(prompts.get(owner)?.content.includes(setter + value + '}}'), 'Wrong assignment: ' + slot);
    assert(active.get(reader)?.content.includes('{{getvar::' + slot + '}}'), 'Inactive or missing reader: ' + slot);
}
for (const [slot, owner, reader, fn] of routeSlots) {
    const call = '➤ <fn:' + fn + '>';
    checkSlot(slot, owner, reader, owner === combatId ? '∅.' : '{{noop}}', call);
    const module = prompts.get(owner).content;
    assert(module.includes('\n<fn:' + fn + '>\n') && module.includes('\n</fn:' + fn + '>'), 'Missing function: ' + fn);
    assert.equal(enabledText.split(call).length - 1, Number(active.has(owner)), 'Unexpected extra dispatch: ' + fn);
}
checkSlot('d&dRolls', dndId, diceId, '{{noop}}', 'userRoll: ' + d20 + '\nnpcRoll: ' + Array(4).fill(d20).join(' | '));
checkSlot('worldSimRolls', worldSimId, diceId, '{{noop}}', 'chaos_trigger: ' + d20 + '\nchaos_band: ' + d20);
const rollBlock = active.get(diceId).content;
assert(rollBlock.startsWith('{{if {{.userDiceCall}}{{.worldSimCall}}}}<diceRolls>') &&
    rollBlock.endsWith('</diceRolls>{{/if}}'), 'Show the dice block only when at least one dice module is on');
const dnd = prompts.get(dndId).content;
const worldSim = prompts.get(worldSimId).content;
assert.doesNotMatch(dnd + worldSim, /<dice_rolls>|\.seed\[|\.chaosRolls|<fn:message_react>/);
for (const [module, fn, fields] of [
    [dnd, 'user_dice', ['userRoll']],
    [dnd, 'npc_dice', ['npcRoll']],
    [worldSim, 'world_sim', ['chaos_trigger', 'chaos_band']],
]) {
    const body = module.split('<fn:' + fn + '>')[1].split('</fn:' + fn + '>')[0];
    assert(module.includes('<diceRolls>') && fields.every(field => body.includes(field)), 'Wrong dice input: ' + fn);
}
// Read the actual table. These are the raw weights before scene, act and plausibility filters.
assert.doesNotMatch(worldSim, /chaos_anchor|active scene → SKIP|<fn:gossip_cycle>|%5/);
assert.match(worldSim, /No fresh opening, protected beat[\s\S]*chaos_trigger < 17 → CALM/);
assert.match(worldSim, /Cap impact only, preserve S\/C\/O.*Ki and Ketsu ≤ minor/);
const bands = [];
for (const [, start, end, kind, size] of worldSim.matchAll(/(\d+)(?:–(\d+))? ([SCO]) (minor|moderate|major|extreme)/g)) {
    assert.equal(+start, bands.length + 1, 'World Sim has a gap or overlap');
    for (let face = +start; face <= +(end ?? start); face++) bands.push(kind + ':' + size);
}
assert.equal(bands.length, 20);
assert.equal(bands[19], 'O:extreme');
const cutoff = Number(worldSim.match(/chaos_trigger < (\d+) → CALM/)?.[1]);
const chances = { CALM: 0, S: 0, C: 0, O: 0 };
for (let trigger = 1; trigger <= 20; trigger++) {
    for (const band of bands) chances[trigger < cutoff ? 'CALM' : band[0]]++;
}
assert.deepEqual(chances, { CALM: 320, S: 20, C: 36, O: 24 });
const arc = prompts.get('01a138a1-2123-7023-8eb7-70c880cfd0b6').content;
const gun = prompts.get('01a138a1-2123-7024-84c7-55bb7197f477').content;
assert.match(arc, /<side_quest>[\s\S]*One slot across offered, active and paused[\s\S]*<\/side_quest>/);
assert.match(gun, /keepsakes can stand alone/);
assert.match(rules, /OOC request to end a side quest/);
assert.match(boot, /SIDE cancellation since the last PLAY[\s\S]+<page:mechanics>/);
assert.match(dnd, /Extra case evidence as a critical bonus requires an explicit episode rule/);

const mechanics = active.get(mechanicsId).content;
// The action prompt describes resolved events. All checks, including retries,
// stay in D&D so switching off the prose module never changes the odds.
const action = prompts.get(combatId).content;
assert.match(action, /<combat>\nACTION & DANGER[\s\S]*<perception>[\s\S]*<consequences>[\s\S]*<player_agency>[\s\S]*<\/combat>/);
assert.doesNotMatch(action, /<diceRolls>|{{roll::|<fn:(?:user|npc)_dice>|\bDC\b/);
assert.match(active.get(routerId).content, /pursuit, escape, rescue,.*\{\{getvar::combatCall\}\}/);
assert.doesNotMatch(rules + mechanics + dnd + action, /hostile first|spoiler question in play → DC/i);
assert.match(dnd, /Preserve valid deductions[\s\S]+<epistemic_contract>/);
assert.match(dnd, /Only a natural 1 → critical failure \| natural 20 → critical success/);
assert.equal(dnd.match(/critical failure/gi)?.length, 1, 'Only the unmodified 1 can critically fail');
if (frozenAlpha) {
    // The frozen alpha snapshot predates the new d20 rules.
    assert.match(dnd, /^Δ≥8 critical success \| 0…7 success \| −3…−1 minor failure \| −7…−4 moderate failure \| Δ≤−8 major failure\.$/m);
} else {
    assert.match(dnd, /^Δ≥8 masterful execution \(no bonus\) \| 0…7 success \| −3…−1 minor failure \| −7…−4 moderate failure \| Δ≤−8 major failure\.$/m);
    assert.match(dnd, /expertise established in the actor’s persona or profile.*before the roll.*Avoid double counting.*player's deductions/);
    assert.match(dnd, /A natural 20 on an actual check earns exactly one small, tangible extra/);
    assert.match(dnd, /Check world\.obstacles before spending a slot or attempt.*still blocked approach costs neither/);
    assert.match(dnd, /After a minor or moderate miss \(−7…−1\).*without an attempt penalty/);
    assert.match(dnd, /On a natural 1 or a major failure \(Δ≤−8\) for an attempted action,.*even with attempts left.*world\.obstacles.*material change removes it/);
    assert.match(action, /Show the one earned advantage/);
    assert.doesNotMatch(dnd + action, /After any noncritical miss|Δ≥8 critical success|critical success may also earn/);
}
assert.match(dnd, /Same conditions → same DC[\s\S]*close only that actor's specific approach in this situation/);

assert.match(mechanics, /\{\{if \.userDiceCall\}\}.*userDiceCall.*npcDiceCall.*\{\{\/if\}\}/);
assert.match(mechanics, /<fn:world_turns>[\s\S]*\{\{if \.worldSimCall\}\}.*worldSimCall.*\{\{\/if\}\}[\s\S]*<page:router>/);
assert.match(active.get(routerId).content, /➤ <fn:pluginFlagChk>[\s\S]*➤ <fn:pluginHookChk>/);
assert.equal(enabledText.split(d20).length - 1, (active.has(dndId) ? 5 : 0) + (active.has(worldSimId) ? 2 : 0),
    'Unexpected number of pre-rolled dice');

// Atlas clauses have no nested conditionals. SillyTavern treats 'off' as false.
// Expand only these simple branches. Other macros (especially the dice) stay untouched.
const atlasToggle = '{{if .sfwAtlas}}';
const modularAtlas = active.get(atlasId)?.content.includes(atlasToggle);
function atlasBranch(text, full) {
    return text.replace(/\{\{if \.sfwAtlas\}\}([\s\S]*?)\{\{\/if\}\}/g, (_, pair) => {
        const [yes, no = '', unexpected] = pair.split('{{else}}');
        assert(yes && unexpected === undefined && !pair.includes('{{if'), 'Invalid Atlas branch');
        return (full ? yes : no).trim();
    });
}
const templateSource = active.get(statesId)?.content;
const template = atlasBranch(templateSource, true);
assert(template, 'Missing active Internal States template');
const notebookRule = active.get('01a138a1-2123-7025-aeb0-a4532689891c')?.content;
assert(notebookRule, 'Missing active GM Notebook');
assert.match(notebookRule, /supplied spoiler-free reference or omit the reminder/);
assert.match(template, /<state:notebook>[\s\S]*Omit locked facts even in reminders[\s\S]*<\/state:notebook>/);
const stateNames = [...template.matchAll(/^<state:([A-Za-z_]+)>$/gm)].map(m => m[1]);
assert.equal(stateNames.length, 16);
assert.equal(new Set(stateNames).size, stateNames.length);
assert.deepEqual([...template.matchAll(/^<\/state:([A-Za-z_]+)>$/gm)].map(m => m[1]), stateNames);
assert(template.includes('FINAL PLAY CHECK: ' + stateNames.length + ' sections'));
if (preset.name === 'Vexa-SFW-Dev') assert(modularAtlas, 'Missing Atlas switch');
if (modularAtlas) {
    const full = atlasBranch(enabledText, true);
    const off = atlasBranch(enabledText, false);
    assert.equal(atlasBranch(active.get(atlasId).content, false).trim(), '');
    assert.match(full, /<internal_atlas_spec>\nPERSISTENCE:[\s\S]*<\/internal_atlas_spec>/);
    assert.match(full, /Small passages within a room.*Preserve actual measurements.*No extra tile/);
    assert.match(full, /actual entry by \{\{user\}\} only → loc_load→loc_rend/);
    assert.equal(full.match(/➤ <fn:atlas>/g)?.length, 2);
    assert.match(full, /<state:locations>[\s\S]+<map_index>[\s\S]+<loc_rend>[\s\S]+<\/state:locations>/);
    assert.doesNotMatch(off, /internal_atlas_spec|fn:atlas|loc_(?:rend|load)|state:locations|active_map_id|active_level|map_index|<grid>|<bbox>|<occupants>|\bcoordinates\b|\bgeometry\b|room_id|\.sfwAtlas/i);
    const compact = atlasBranch(templateSource, false);
    const retained = stateNames.filter(name => name !== 'locations');
    assert.equal(retained.length, 15);
    assert.deepEqual([...compact.matchAll(/^<state:([\w]+)>$/gm)].map(m => m[1]), retained);
    assert.deepEqual([...compact.matchAll(/^<\/state:([\w]+)>$/gm)].map(m => m[1]), retained);
    assert(compact.includes('FINAL PLAY CHECK: 15 sections'));
    assert.match(compact, /<room>.*<\/room>\s*<user_pos>.*in words.*<\/user_pos>\s*<entries>.*<\/entries>\s*<obstacles>.*<\/obstacles>\s*<audio>/);
    for (const text of [full, off]) {
        assert.match(text, /➤ <fn:scene_entry> once, even if empty/);
        assert.match(text, /<fn:scene_entry>\n[\s\S]+?⇤\n<\/fn:scene_entry>/);
        assert.match(text, /Check access, doors and stairs.*clearance.*width, height and load/);
        assert.match(text, /Keep real dimensions fixed.*Body lengths/);
        assert.match(text, /<obstacles>.*who is blocked from which approach and why.*<\/obstacles>/);
        assert.match(text, /Protect undiscovered proof routes and trigger details.*Its contents still require access/);
        assert.match(text, /<ct>\[PLAY count .*previous PLAY ct \+ 1.*attempt numbers.*<\/ct>/);
        assert.match(text, /Carry unchanged persistent records forward.*no applicable entries/);
        assert.match(text, /FINAL PLAY CHECK: 1[56] sections in order, matching opening and closing tags/);
        assert(!text.includes('If a block has no updates'));
        assert.equal(text.split(d20).length, enabledText.split(d20).length);
        assert.equal(text.match(/➤ <fn:world_turns>/g)?.length, 1);
    }
}
// Check the NPC update paths, including their common checks after a time jump.
const turns = atlasBranch(active.get(worldTurnsId)?.content ?? '', true);
const update = turns.match(/<fn:world_turns>\n([\s\S]*?)\n<\/fn:world_turns>/)?.[1];
assert(update?.includes('0. CHANGE:') && update.includes('<npc_creation>'), 'Missing NPC change or role check');
const levels = [...update.matchAll(/^(FULL|VIP|SUPPORT) \| .*\n([\s\S]+?)\n\n/gm)];
assert.deepEqual(levels.map(m => m[1]), ['FULL', 'VIP', 'SUPPORT']);
for (const [, name, body] of levels) {
    const count = { FULL: 13, VIP: 5, SUPPORT: 2 }[name];
    const numbers = [...body.matchAll(/^(\d+)\. /gm)].map(m => Number(m[1]));
    assert.deepEqual(numbers, Array.from({ length: count }, (_, n) => n + 1), 'Wrong check list for ' + name);
    assert(!body.includes('⇤'), 'Do not bypass shared checks in ' + name);
}
const destination = modularAtlas ? 'destination' : 'room_id';
const travelCall = '<fn:pathfind target="' + destination + '">';
assert(update.split('ALL DEPTHS including time jumps:')[1]?.includes('➤ ' + travelCall));
assert.match(update.split('➤ ' + travelCall)[1] ?? '', /<consequences>[\s\S]*remaining solutions/);
assert.match(turns.split(travelCall)[2] ?? '', /elapsed time[\s\S]*<\/fn:pathfind>/);
assert.match(turns, /<fn:offScreenChk>\nAudit only/);
assert.match(tail, /➤ <fn:offScreenChk>/);
assert.doesNotMatch(turns + template, /movement (?:token|budget)|infinite movement|Manhattan distance/i);
for (const key of ['actors', 'restrict: meeting', 'restrict: information_exchange', 'subject', 'regular solution path']) {
    assert(consequences.includes(key), 'Missing episode guard: ' + key);
}

// A rumor is also an information transfer, whether planted or spread later.
const helpers = active.get(helperId).content;
// The first exported alpha predates the independent arrival and recovery rules.
if (preset.name === 'Vexa-SFW-Dev') {
    assert.match(rules, /<ai_persona>[\s\S]+Each character lives on the current page[\s\S]+<\/ai_persona>/);
    assert.match(consequences, /Episodes allowed: \{\{getvar::sfwEpisodes\}\}.*selected episode plan.*Free play otherwise/);
    assert.match(rules, /<secret> content, episode solutions and future answers.*reveal conditions/);
    assert.match(arc, /FREE:.*No automatic episode[\s\S]+EPISODE:.*fixed answer.*SIDE never defines or replaces it/);
    assert.doesNotMatch(arc + template, /devoweled|designated final track|MUST be generated in full/i);
    assert.match(arc, /Accept an early solution.*evidence/);
    assert.match(arc, /player-made detour.*when earned.*milestone.*proof and reveal conditions.*choice.*unrelated favors optional/i);
    assert.match(gun, /w1 .*w2 .*w3 .*Age is descriptive only/);
    assert.match(gun, /player following accessible evidence can act immediately/);
    assert.match(gun, /greeting facts valid under <player_agency>.*unaccepted PC commitments/);
    // A recap cannot create an obligation, repeat a reward or serve as a save.
    assert.match(active.get(firstTurnId).content, /episode_carry is prior history.*Never replay.*inherit turns/);
    const ending = arc.match(/<episode_end>\n([\s\S]+?)\n<\/episode_end>/)?.[1];
    assert(ending && ending.includes('Disabled, no selected plan or already closed'));
    for (const outcome of ['SUCCESS', 'PARTIAL', 'FAILURE', 'ALTERNATE', 'ABANDONED', 'SKIPPED']) {
        assert(ending.includes(outcome), 'Missing episode outcome ' + outcome);
    }
    assert.match(ending, /public recap.*important bonds.*actually earned.*hidden answers/);
    assert.match(lint, /<fn:stateLint>[\s\S]*?actual outcomes.*Check the episode outcome once per <episode_end>/);
    assert.match(rules, /Explicit OOC quit.*On PAUSE.*defer recording it to the next PLAY/);
    assert.match(boot, /episode exits since last PLAY.*without another recap or case turn/);
    assert.match(template, /EP id \| active\/paused\/closed \| turns \| start date\/time \| result/);
    assert.match(tail, /<page:output>[\s\S]+?<episode_end> after the scene unless already given on PAUSE.*End with (?:<!-- GFX_START -->, )?one complete <internal_states>/);
    if (pagesUseSharedResponse()) {
        assert.match(tail, /End with <!-- GFX_START -->, one complete <internal_states> per <internal_states_spec>, then <!-- GFX_END -->\. Close each section once by name/);
        assert.match(tail, /direct OOC questions leave locked answers undisclosed/);
        assert.match(rules, /OOC hints on request: \{\{getvar::sfwHints\}\}.*known evidence.*link.*possible next move/);
        assert.match(template, /\{\{getvar::sfwVent\}\}.*compact = one short line/);
        assert.match(template, /Wrap only <internal_states> in <!-- GFX_START --> and <!-- GFX_END -->/);
        assert.match(gun, /Keep authored future events, undiscovered tests and their triggers in the source/);
        assert.match(active.get(diceId).content, /natural 20 on a userRoll or npcRoll check earns one tangible extra.*chaos_trigger and chaos_band only in World Sim/);
        assert.match(rules, /Remembering an object grants no ownership.*Possession alone reveals no history/);
        assert.doesNotMatch(rules, /A remembered object proves possession/);
        assert.match(active.get(statesId).content, /WITNESSED covers only details personally perceived.*INFERRED estimate/);
        assert.match(active.get(diceId).content, /Match the names to npcRoll left to right.*Include the active card lead.*discard the first number.*with the second.*Never shift left.*No fifth roll/);
        assert.match(active.get(dndId).content, /specified participation order controls the opening.*Routine work.*reserves/);
    }
    assert.match(boot, /OOC corrections and directions since the last PLAY.*<gmnotebook> on this PLAY/);
    assert.match(notebookRule, /recall questions[\s\S]+confirmed correction to its actual field[\s\S]+Legacy thread/);
    assert.match(template, /<ent>\[R\|D\].*<gmnotebook>/);
    assert.equal(mechanics.match(/➤ <fn:world_turns>/g)?.length, 1);
    assert.match(mechanics, /WORLD_TURNS: One pass for the elapsed interval.*handles all tracked NPCs/);
    assert.doesNotMatch(mechanics, /↺.*<fn:world_turns>/);
    assert.match(mechanics, /HECKLE:.*previous PLAY's question once.*state:story_notes\.heckle.*Skip ∅/);
    assert.match(template, /<heckle>\[One optional continuity question.*Otherwise ∅\]<\/heckle>/);
    assert.match(template, /One record per character.*A future trigger is no memory/);
    assert.match(boot, /including PLAY with OOC or images.*Skip PAUSE and tool-only messages/);
    assert.match(boot, /unrecoverable fact previously established for the player, PAUSE.*before advancing time, ct or rolls.*one short question.*Never ask for hidden facts/);
    assert.doesNotMatch(enabledText, /\bmessage_(?:trigger|target|react)\b/);
    // Keep the content flag reserved by AetherKit and all ten extension slots.
    assert.match(boot, /FLAG content: Calm\/Conflict\/Combat/);
    for (const prefix of ['flag', 'hookCall']) {
        for (let i = 1; i <= 5; i++) assert(helpers.includes('{{getvar::' + prefix + i + '}}'));
    }

    // Only named page definitions have their own line. Exclude SDK examples in helper comments.
    const routes = [...enabledText.matchAll(/^<page:(\w+)>\n([\s\S]*?)^<\/page:\1>$/gm)]
        .map(([, page, body]) => [page, [...body.matchAll(/⇥ <page:(\w+)>/g)].map(m => m[1])]);
    assert.deepEqual(routes, [
        ['boot', ['mechanics']], ['mechanics', ['router']], ['router', ['solo', 'ensemble']],
        ['solo', ['tail']], ['ensemble', ['tail']], ['tail', ['aux']], ['aux', ['output']], ['output', []],
    ], 'Unexpected play route');

    // 41 owns the description, 45 owns weight and age. The optional cycle has no caller.
    assert.equal(enabledText.split('g:desc:knows:{names}').length - 1, 1);
    assert.match(gun, /concrete unresolved consequence.*g:desc:knows:\{names\}.*reveal locks/);
    assert.match(template, /<bullet>\[description\] \| w\[number\] age\[number\]<\/bullet>/);
    assert.doesNotMatch(enabledText, /g:W:\d+:Age:/i);
    assert.match(worldSim, /<fn:gossip_plant>.*actual transmission/);
    assert.match(helpers, /<fn:gossip_plant>\n[\s\S]*?actual witnesses[\s\S]*?state:entityMem.*V:WITNESSED.*V:TOLD_BY.*V:GOSSIP[\s\S]*?<chekhov>.*No spread or fire here/);
    assert.doesNotMatch(enabledText, /gossip_cycle|\bK\(g\)|\bAXIS_TICK\b/, 'Keep automatic rumor propagation outside the model context');
    assert.equal(active.get('01a138a1-2123-7033-b90b-375379086879')?.name, '━Antithesis');
    assert.equal(active.get('01a1d1ce-5e8f-7000-b25f-e20e5b760650')?.name, '╒══ PLAY ROUTE ══╕');
    assert.match(rules.split('<request>')[1].split('</request>')[0], /RECOVERY:.*missing save fact.*clear unquoted answer.*Resume the pending action once.*OOC alone stays PAUSE.*Withdrawal alone → PAUSE/);
    assert.match(boot, /Leave the unresolved action pending per <request>/);
    const router = active.get(routerId).content;
    assert.doesNotMatch(boot + router, /entry_beat|≥2 named NPCs/);
    assert.match(router, /DISPATCH[\s\S]+actual change of room, floor or site.*➤ <fn:scene_entry> once, even if empty[\s\S]+5\. ROUTE[\s\S]+npc_count/);
    const entry = helpers.split('<fn:scene_entry>')[1].split('</fn:scene_entry>')[0];
    assert.match(entry, /active_map_id and active_level[\s\S]+loc_load to loc_rend under the same ID/);
    assert.doesNotMatch(entry, /mid-action|npc_count|pay attention/);
}
for (const fn of frozenAlpha ? ['gossip_plant', 'gossip_cycle'] : ['gossip_plant']) {
    const body = helpers.split('<fn:' + fn + '>')[1]?.split('</fn:' + fn + '>')[0];
    assert(body?.includes('<consequences>'), 'Missing episode restrictions in ' + fn);
}

// The system instruction and the saved pace have distinct tags. Only the latter reaches the HUD.
const pacing = active.get(pacingId);
assert(pacing?.role === 'system' && pacing.injection_position === 1 && pacing.injection_depth === 0,
    'Scene Pacing must be active at depth zero');
for (const [id, prompt] of prompts) {
    if (id !== pacingId) assert.doesNotMatch(prompt.content, /::sfwPace_|getvar::sfwPacing\b/,
        'Keep pacing selection in Scene Pacing: ' + prompt.name);
}
assert.equal(enabledText.match(/^<scene_pacing>$/gm)?.length, 1, 'Expected one pacing policy');
assert.equal(enabledText.split('</scene_pacing>').length - 1, 1, 'Duplicate pacing policy');
assert.match(active.get(bootId).content, /<scene_pacing>[\s\S]*⇥ <page:mechanics>/);
assert(!prompts.has('157af29f-a896-46b7-93b0-9bc4452d8580'), 'Retired Slow Pacing override');
assert.doesNotMatch(enabledText, /<anti_resolution>|end mid-tension|filler (?:is default|first)|never repeat timestamp|default 5[–-]7 minutes|at least 100 turns|200\+ ticks|never start and resolve scenes/i,
    'A legacy pacing constraint is still active');
if (!frozenAlpha) {
    assert.match(paces.get('extra_slow'), /Fixed deadlines still apply/);
    if (!process.argv[2]) {
        // Current development text only. Older explicit imports retain their own wording.
        assert.match(rules, /alternate approaches.*fixed evidence or a visibility limit.*manufacture proof/);
        assert.match(outputLength, /clue or action can land in a few lines/);
        assert.match(template, /knownBy list.*V:TOLD_BY memory dated now.*One source per <mem>/);
        assert.match(pacing.content, /gesture carry the entire turn.*question arise from the speaker/);
        assert.match(pacing.content, /last confirmed clock plus the exact elapsed duration.*remaining interval playable/);
        assert.match(tail, /closing beat against <scene_pacing>/);
    }
    assert.match(pacing.content, /A short reply or a future date alone never requests a jump/);
    assert.match(pacing.content, /scene has genuinely closed.*may end the day.*last chance to act before a known deadline/);
    assert.match(pacing.content, /explicitly reverses your cut via OOC.*before the next action.*knowledge gained after the cut/);
    assert.match(pacing.content, /actual start if it occurs.*delays, cancellations and missed deadlines per <continuity>/);
    const fidelity = active.get(fidelityId).content;
    assert.match(fidelity, /SOURCE:.*greeting per <player_agency>.*Dialogue examples guide only.*voice per <npc_voice>/);
    assert.match(fidelity, /TEMPERAMENT:.*Preserve earned growth per <agency>.*core principles.*episode or season/);
    assert.match(fidelity, /card or persona traits.*always.*never.*current convictions.*boundaries and refusals.*<player_agency>/);
    const npcSlots = dnd.match(/<fn:npc_dice>\n([\s\S]*?)\n<\/fn:npc_dice>/)?.[1];
    assert.match(npcSlots, /Before filtering checks or reading dice.*slots 1–4.*card co-leads.*previous state:onscreen ent_on order.*first involvement/);
    assert.match(npcSlots, /skips, exits and returns for this PLAY.*actual check.*owner's slot.*fifth NPC.*only that check pending/);
    assert.doesNotMatch(npcSlots, /left to right/);
}
const paceValues = ['SLOW', 'FLOW', 'PUSH'];
for (const value of paceValues) assert(pacing.content.includes(value), 'Missing pace: ' + value);
assert.equal(enabledText.split('<pacing>').length - 1, 1, 'Reserve <pacing> for the state field');
const worldTemplate = template.match(/<state:world>[\s\S]*?<\/state:world>/)?.[0];
assert(worldTemplate?.includes('<pacing>[' + paceValues.join('|') + ']</pacing>'), 'Missing saved pace');

// Check the state contract and the call order on both play routes.
const sola = active.get('01a138a1-2123-7017-99ce-f13573d1d0c4')?.content;
const tide = active.get('01a138a1-2123-7018-ac93-2147ba57b2de')?.content;
const matrix = active.get('01a138a1-2123-7019-a63c-19c9a574f4d3')?.content;
const dam = active.get('01a138a1-2123-701a-82d3-523337b378a9')?.content;
const pages = active.get(pagesId)?.content;
assert.match(sola, /elapsed story time.*trigger.*temperament.*original anchor/);
assert.doesNotMatch(sola + tide + matrix + dam, /3 turns|per.turn|blast radius|open never decays|MUST be ≥3/i);
assert.match(tide, /one complete English branch/i);
const examples = [...tide.matchAll(/\[([A-Za-z]+)→([A-Za-z]+)→([A-Za-z]+)\]/g)];
assert.deepEqual(examples.filter(m => m[1] !== 'Primary').map(m => m[1]),
    ['Love', 'Joy', 'Surprise', 'Anger', 'Sadness', 'Fear']);
assert.match(tide, /no salient feeling → ∅/);
function pagesUseSharedResponse() {
    return active.get(pagesId)?.content.includes('<fn:npc_response>\n');
}
function responsePath(page) {
    const path = pages.split('<page:' + page + '>')[1]?.split('</page:')[0];
    if (!pagesUseSharedResponse()) return path;
    const blocks = [...pages.matchAll(/<fn:npc_response>\n([\s\S]*?)⇤\n<\/fn:npc_response>/g)];
    assert.equal(blocks.length, 1, 'Expected one NPC response definition');
    assert.equal(path?.split('➤ <fn:npc_response>').length, 2, 'Expected one shared NPC call on ' + page);
    assert.match(path, /➤ <fn:npc_response>\s*⇥ <page:tail>/);
    assert.match(blocks[0][1], /<knowledge_sanity>[\s\S]+<fn:emotion>[\s\S]+<fn:character_fidelity>[\s\S]+<fn:axes target="X">[\s\S]+<agency>/);
    return path.replace('➤ <fn:npc_response>', blocks[0][1]);
}
for (const path of [update, ...['solo', 'ensemble'].map(responsePath)]) {
    assert.equal(path?.split('➤ <fn:emotion>').length, 2, 'One emotion call before evaluating recipients');
    assert.match(path, /➤ <fn:emotion>[^↺]+↺ per relevant target ➤ <fn:axes target="X">/);
}
assert.match(matrix, /0 unsupported.*8–11 established.*19–20 exceptional/);
assert.match(matrix, /At \+3 or -3.*reset acc to 0/);
assert.match(matrix, /Legacy 🌶️\/😠.*only from established history.*\[0,0\]/);
if (frozenAlpha) assert.match(helpers, /Philia\(n,k\)≥8/);
assert.doesNotMatch(helpers, /(?:Philia|Echthros)_acc/);
assert.match(pacing.content, /platonic for life.*refuse permanently.*Repeated pressure/);
assert.match(dam, /guarded → cautious → receptive → comfortable → open/);
const pairSpec = template.match(/<state:pair>([\s\S]*?)<\/state:pair>/)?.[1];
assert.match(pairSpec, /<mode>mode:\[mode\]<\/mode>\s*<status>status:\[status\]<\/status>/);
assert.doesNotMatch(pairSpec, /<dam>|Gate:|🌶|😠/);
assert.match(template, /<state:dam>[\s\S]*?<sluice>.*Gate:\[gate\][\s\S]*?Rel:\[h\|c\|r\|o\]<\/filters>/);
assert.doesNotMatch(template, /\blonging\b|crack\)|strain\)|Eros|slow-burn/);
assert.equal(template.match(/<tfdy>.*IW#/g)?.length, 2, 'On/off-screen records need the same outward demeanor');

// The optional tracking prompt is off by default. Check its wiring even when skipped.
assert(prompts.has(npcTrackingId), 'Missing NPC tracking prompt');
const tracking = withoutComments(prompts.get(npcTrackingId).content);
for (const [slot, section, arrow] of [['dualPairTracking', 'pair', '↔'], ['dualDamTracking', 'dam', '→']]) {
    const setter = '{{setvar::' + slot + '::';
    const getter = '{{getvar::' + slot + '}}';
    assert.deepEqual(slotUses.get(slot), [[systemVarsId, 'setvar'], [npcTrackingId, 'setvar'], [statesId, 'getvar']],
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
assert.equal(scripts.size, modularAtlas ? 156 : 153, 'Unexpected number of embedded regex rules');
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
// Render the real Thoughts template with zero, one and two card leads. A missing
// answer tag can merge adjacent records even if the regex still compiles.
const thoughtTab = scripts.get('fdc7337e-8332-51ed-8445-b4cdc8fab4f5');
const thoughtCard = scripts.get('61f61935-e8c9-5533-a34d-7a0db3205415');
for (const rule of [thoughtTab, thoughtCard]) {
    assert(rule?.markdownOnly && !rule.disabled && rule.placement.includes(2), 'Missing Thoughts display');
}
const thoughts = template.match(/<state:thoughts>([\s\S]*?)<\/state:thoughts>/)?.[1];
assert(thoughts?.includes('<POV>') && thoughts.includes('card co-leads only'), 'Missing thought eligibility rule');
const interview = thoughts.match(/<ent_think>[\s\S]*?<\/ent_think>/)?.[0];
assert(interview, 'Missing card interview template');
for (const names of [[], ['Pixel'], ['Pixel', 'Sam']]) {
    const entries = names.map(name => interview.replace('[name]', name)
        .replace(/<tQ([1-5])>\[[^\n]*?\]<\/tQ\1>/g,
            (_, i) => '<tQ' + i + '>' + (i === '3' ? '∅' : name + i) + '</tQ' + i + '>'));
    let panel = '<state:thoughts>' + (entries.join('\n') || '∅') + '</state:thoughts>';
    for (const rule of [thoughtTab, thoughtCard]) panel = panel.replace(patterns.get(rule.id), rule.replaceString);
    assert(panel.includes('data-p="thoughts"') && !panel.includes('<ent_think>'), 'Unrendered thoughts panel');
    if (!names.length) assert(panel.includes('>∅</div>'), 'Empty Thoughts panel lost');
    const cards = panel.match(/<article\b[\s\S]*?<\/article>/g) ?? [];
    assert.equal(cards.length, names.length, 'Lost or merged card interviews');
    names.forEach((name, i) => {
        assert(cards[i].includes('>' + name + '</span>'), 'Thought assigned to the wrong lead');
        const answers = [...cards[i].matchAll(/class="thought-v">([^<]*)<\/span>/g)].map(m => m[1]);
        assert.deepEqual(answers, [name + '1', name + '2', '∅', name + '4', name + '5']);
    });
}

// A rescheduled event and an unrelated deadline share the single Horizon capture.
assert.equal(enabledText.match(/^<continuity>$/gm)?.length, 1, 'Expected one continuity policy');
assert.match(rules, /<continuity>[\s\S]*?<scene_pacing>[\s\S]*?state:story_notes\.horizon[\s\S]*?<\/continuity>/);
assert.match(active.get(bootId).content, /state:story_notes\.horizon[\s\S]*?<continuity>/);
const notes = template.match(/<state:story_notes>[\s\S]*?<\/state:story_notes>/)?.[0];
assert.equal(notes?.match(/<horizon>/g)?.length, 1, 'Expected one Horizon field in Story Notes');
assert.match(notes, /<motives>.*hidden.*locked.*<\/motives>/, 'Keep hidden goals but protect locked facts');
assert(mechanics.includes('<state:story_notes>'), 'Mechanics must consult Story Notes');
assert(rules.includes('Keep locked lorebook facts') && rules.includes('all state fields'), 'Missing lorebook protection');
const notesTab = scripts.get('f5018497-cec3-5616-9822-e0fa7abf344e');
assert(notesTab?.markdownOnly && !notesTab.disabled && notesTab.placement.includes(2), 'Missing Story Notes display');
for (const pending of ['14.12. 20:45 Führung mit Eva • 14.12. 23:00 letzter Zug', '14.12. 23:00 letzter Zug', '∅']) {
    const input = notes.replace(/<horizon>\[[^\n]*?\]<\/horizon>/, '<horizon>' + pending + '</horizon>');
    const panel = input.replace(patterns.get(notesTab.id), notesTab.replaceString);
    assert(panel.includes('>Horizon</span><span class="s-v">' + pending + '</span>'),
        'Story Notes lost, split or misplaced pending dates: ' + pending);
}

// Bound the visible header to minutes. A timed scene can retain seconds in the save.
assert.match(active.get(headerId).content, /current minute of state:world\.time.*without rounding up/);
assert.match(worldTemplate, /<time>.*include seconds.*17:57:36 Uhr.*5:57:36 PM.*<\/time>/);
assert.match(rules, /<continuity>[\s\S]*established seconds in state:world\.time[\s\S]*shared schedule supports an estimate[\s\S]*<\/continuity>/);
assert.match(rules, /<knowledge_sanity>[\s\S]*TOLD_BY requires an actual speaker, recipient and disclosure[\s\S]*<\/knowledge_sanity>/);
assert.match(template, /<state:entityMem>[\s\S]*TOLD_BY[\s\S]*<\/state:entityMem>/);
assert.match(turns, /<fn:offScreenChk>[\s\S]*(?:route knowledge|travel facts they received) per <knowledge_sanity>[\s\S]*<\/fn:offScreenChk>/);
if (pagesUseSharedResponse()) assert.match(turns, /Elapsed time alone reveals no route, destination or waypoint.*itinerary supports an estimate, never an observation/);
// The World tab supplies its own icons. The raw display fields share the header's locale.
for (const field of ['time', 'date', 'weather']) {
    const instruction = worldTemplate.split('<' + field + '>')[1]?.split('</' + field + '>')[0];
    assert(instruction?.includes('as in header, no icon'), 'Missing localized state field: ' + field);
}
const worldTab = scripts.get('e57bc0cf-5d6a-5fd3-85b7-8f02a0c6632f');
assert(worldTab?.markdownOnly && !worldTab.disabled && worldTab.placement.includes(2), 'Missing world tab');
// Pass both locales through the actual summary and World tab. Values are fixtures,
// not an assertion that the model advances time or converts temperatures correctly.
const localHeaders = [
    { time: '17:58 Uhr', date: 'Dienstag, 15. Dezember 2026', weather: 'Regen, 6 °C' },
    { time: '5:58 PM', date: 'Tuesday, December 15, 2026', weather: 'Rain, 43 °F' },
    { time: '17:57:36 Uhr', date: 'Dienstag, 15. Dezember 2026', weather: 'Regen, 6 °C' },
    { time: '5:57:36 PM', date: 'Tuesday, December 15, 2026', weather: 'Rain, 43 °F' },
    { time: '00:00 Uhr', date: 'Mittwoch, 16. Dezember 2026', weather: 'Schnee, −7 °C' },
    { time: '12:00 AM', date: 'Wednesday, December 16, 2026', weather: 'Snow, 19 °F' },
];
for (const pace of paceValues) {
    for (const header of localHeaders) {
        const values = { ct: '7', pacing: pace, ...header };
        const input = worldTemplate.replace(/<(\w+)>\[[^\n]*?\]<\/\1>/g,
            (_, tag) => '<' + tag + '>' + (values[tag] ?? 'sample') + '</' + tag + '>');
        const panel = input.replace(patterns.get(worldTab.id), worldTab.replaceString);
        assert(panel.includes('data-pace="' + pace + '"') && panel.includes('CT 7'), 'World tab lost turn or pace');
        const view = displayStates('<internal_states>' + input + '<state:vent></state:vent></internal_states>');
        const summary = view.match(/<summary>([\s\S]*?)<\/summary>/)?.[1];
        for (const field of Object.values(header)) {
            assert(panel.includes(field) && summary?.includes(field), 'Lost localized World field: ' + field);
        }
    }
}
// The spoiler boundary must survive even a malformed header. Only parse known fields.
if (scripts.has('360a9c24-b2f6-4d85-a43b-c779ff2dfe8b')) {
    const worldSample = (body) => '<internal_states><state:world>' + body
        + '<room>quiet</room><user_pos>∅</user_pos><entries>∅</entries><obstacles>∅</obstacles>'
        + '<audio>∅</audio><pacing>FLOW</pacing></state:world>'
        + '<state:vent><vent>Never in the headline</vent></state:vent></internal_states>';
    const wide = displayStates(worldSample('<ct>4</ct><loc>Old House</loc><time>18:00</time><weather>Wind > 50 km/h</weather>'));
    assert(wide.includes('data-p="world"') && wide.includes('Wind > 50 km/h'));
    const headed = [
        '<seed>hidden</seed><ct>4</ct><loc>Old House</loc><time>18:00</time><precise_time>18:00:29</precise_time><date>Monday</date><weather>Rain</weather>',
        '<ct>4</ct><time>18:00</time><loc>Old House</loc><weather>Rain</weather>',
        '<ct>4</ct><loc>Old House</loc><time>18:00</time> stray <weather>Rain</weather>',
    ];
    for (const head of headed) {
        const rendered = displayStates(worldSample(head));
        const summary = rendered.match(/<summary>([\s\S]*?)<\/summary>/)?.[1];
        for (const item of ['Old House', '18:00', 'Rain']) assert(summary?.includes(item));
        assert(!summary.includes('stray') && !summary.includes('18:00:29'));
        assert(rendered.includes('data-p="world"') && rendered.includes('CT 4'));
        assert(rendered.includes('class="w-loc">📍 Old House') && rendered.includes('🕰 18:00'));
        if (head.includes('Monday')) assert(summary.includes('Monday'));
    }
    for (const head of [...headed, '<broken>Not for the reader</broken>', '<ct>4</ct><loc>Partial</loc>', '']) {
        const rendered = displayStates('A visible remark.\n\n' + worldSample(head) + '\nVisible ending.');
        const group = rendered.match(/<details class="ist-wrap"[^>]*><summary>([\s\S]*?)<\/summary>/);
        assert(group?.[1].includes('⚠ Spoiler') && !group[0].includes(' open>'));
        assert(!group[1].includes('Never in the headline') && !group[1].includes('Not for the reader'));
        assert(rendered.indexOf('Never in the headline') > group.index && rendered.indexOf('Never in the headline') < rendered.lastIndexOf('</details>'));
        assert(rendered.startsWith('A visible remark.') && rendered.endsWith('Visible ending.'));
    }
}
// Co-lead injuries share the existing status field with the player character.
const inventory = scripts.get('6c7c86e3-2f64-53e7-8d5d-d07db6a5a23f');
assert(inventory?.markdownOnly && !inventory.disabled && inventory.placement.includes(2), 'Missing inventory display');
const status = 'Alex – cold | Pixel – recovering';
const sampleInv = template.match(/<state:inv>[\s\S]*?<\/state:inv>/)?.[0]
    ?.replace(/<status>\[[^\n]*?\]<\/status>/, '<status>' + status + '</status>');
assert(sampleInv?.replace(patterns.get(inventory.id), inventory.replaceString).includes('>' + status + '</span>'),
    'Lead conditions did not render in the inventory');
const entity = scripts.get('6bef7e0b-0618-572b-aeea-4bb988a6daae');
assert(entity?.markdownOnly && !entity.disabled && entity.placement.includes(2), 'Missing entity display');
const look = '∅ | dark | brown | ∅ | cardigan | ∅ | ∅';
const portrait = template.match(/<ent_col>\s*<name>[\s\S]*?<\/ent_col>/)?.[0];
assert(portrait?.includes('VIP |') && portrait.includes('VIP only:'), 'Missing VIP marker or secret policy');
function renderProfile(persona, secret, fontColor = 'jade #009E73') {
    const sample = { name: 'Mark', fontColor, look, persona, private: secret };
    const input = portrait.replace(/<(name|fontColor|look|voice|persona|private)>\[[^\n]*?\]<\/\1>/g,
        (_, tag) => '<' + tag + '>' + (sample[tag] ?? '∅') + '</' + tag + '>');
    return input.replace(patterns.get(entity.id), entity.replaceString);
}
const uncolored = renderProfile('quiet observer', 'knows the back way', '∅');
assert(uncolored.includes('data-identity-color="∅"') && !uncolored.includes('<ent_col>'));
assert.match(uncolored, /<details class="entity-private"><summary>[^<]+<\/summary><p>knows the back way<\/p><\/details>/);
assert(!renderProfile('observer', '∅', 'invalid" data-test="x').includes('entity-profile'),
    'Profile color values must remain allowlisted');
const supporting = renderProfile('driver | helpful', '∅');
const promoted = renderProfile('VIP | driver | taps the machine twice', 'collects obsolete tickets');
for (const profile of [supporting, promoted]) {
    assert(profile.includes('entity-profile') && profile.includes('<dd>' + look + '</dd>'),
        'Optional appearance details did not render in the entity profile');
    assert(profile.includes('>Mark</span>') && profile.includes('data-identity-color="#009E73"'),
        'VIP status must preserve name and color');
}
assert(supporting.includes('<p>∅</p>') && !supporting.includes('VIP |'), 'Minor role needs no secret');
assert(promoted.includes('VIP | driver | taps the machine twice') && promoted.includes('<p>collects obsolete tickets</p>'),
    'VIP habit or private detail lost');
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
if (modularAtlas) {
    // Use real embedded rules. Only substitute the two ST variables used by these fixtures.
    const marker = '57429b48-b2e7-5ac7-9732-8ac9da5ffa85';
    const origin = '970a572b-b62d-5a46-8723-84aa020380e2';
    const doorway = 'd9b35b6a-2301-598a-bbd5-79fb8ca09741';
    const omitMap = '50e71799-1d84-4fde-a82b-ce2ba6f5c2f5';
    const endings = '360a9c24-b2f6-4d85-a43b-c779ff2dfe8b';
    const whenFull = '{{if {{.sfwAtlas != off}}}}';
    function apply(id, input, full = true) {
        const rule = scripts.get(id);
        const re = patterns.get(id);
        assert(rule && !rule.disabled && rule.placement.includes(2), 'Missing active state rule ' + id);
        const pattern = rule.findRegex.slice(1, rule.findRegex.lastIndexOf('/')).replaceAll('{{user}}', 'Alex')
            .replace(whenFull + '(?!){{/if}}', full ? '(?!)' : '');
        return input.replace(new RegExp(pattern, re.flags), rule.replaceString);
    }
    const css = scripts.get('a2a110ca-a2fe-5021-bbb1-504a6e9b70fa').replaceString;
    assert(css.includes(':has(>.ist-atlas-occ-src>.ist-room-user)>.ist-atlas-room-name{align-items:flex-start'));
    const progress = scripts.get('853dc65e-a67f-5859-96e4-0a6714bae950').replaceString;
    assert(progress.includes(whenFull) && progress.split(whenFull)[1].split('{{/if}}')[0].includes('>LOCATIONS<'));
    assert(scripts.get(omitMap).promptOnly && !scripts.get(omitMap).markdownOnly);
    assert.equal(scripts.get(omitMap).substituteRegex, 1);
    const before = '<state:offscreen_agendas>Eva</state:offscreen_agendas>\n';
    const section = '<state:locations><map_index>tower</map_index></state:locations>\n';
    const after = '<state:entityMem>Pixel</state:entityMem>';
    const history = before + section + after;
    assert.equal(apply(omitMap, history), history);
    assert.equal(apply(omitMap, history, false), before + after);
    for (const other of [section, before + after, before + section, before + '<state:locations>' + history]) {
        // An unclosed prefix must never consume another section or the next save.
        assert.equal(apply(omitMap, other, false), other.replace(history, before + after));
    }

    assert(scripts.get(marker).markdownOnly && !scripts.get(marker).promptOnly);
    assert.equal(scripts.get(marker).substituteRegex, 2, 'The persona name must be escaped');
    const room = (id, map, z) => '<loc_rend><id>' + id + '</id><map_id>' + map + '</map_id><name>Absatz</name>'
        + '<dim>5x5x3</dim><grid>[0,0,' + z + ']</grid><occupants>Pixel [2,3]</occupants></loc_rend>';
    const upper = room('b', 'tower', 1);
    const scene = pos => '<state:world><ct>2</ct><loc>Turm – Absatz</loc><user_pos>' + pos + '</user_pos></state:world>'
        + '<state:locations><map_index><active_map_id>tower</active_map_id><active_level>1</active_level></map_index>'
        + room('c', 'hotel', 1) + room('a', 'tower', 0) + upper + '</state:locations>';
    for (const pos of ['[1,2.5]', 'Alex [1,2.5], am Fenster', 'Alex: [1, 2.5]']) {
        const input = scene(pos);
        const result = input.replace(upper, upper.replace('Pixel', 'You [1,2.5] | Pixel'));
        assert.equal(apply(marker, input), result);
        assert.equal(apply(marker, result), result);
    }
    for (const input of [scene('∅'), scene('Eva [2,3]'), scene('[1,2,1]'), scene('[2,3] [1,2]'),
        scene('[2,3]').replace(upper, upper.replaceAll('loc_rend', 'loc_load'))]) {
        assert.equal(apply(marker, input), input, 'No invented player position');
    }
    const start = '<span class="ist-room-exit-layer"><span class="ist-exit-grid-source">[-5,0,-1]</span>';
    const doors = 'E:hall [0,2] | W:a [-5,2,-1] | W:b [-5,2,0] | W:c [-5,2,1,1]';
    const exits = '<span class="ist-exit-source">' + doors + '</span></span>';
    const layer = apply(origin, start);
    assert(layer.includes('data-exit-level="-1"'));
    const layout = scripts.get('382991c9-1e4b-5967-81a3-948ca4ef7da9').replaceString;
    assert(layout.includes('data-exit-level="$12"'));
    for (const prefix of [layer, '<span class="ist-atlas-exit-layer" data-exit-level="-1">']) {
        const out = apply(doorway, prefix + exits);
        assert.equal(out.match(/class="ist-door-marker"/g)?.length, 2);
        assert(out.includes('Door E:hall') && out.includes('Door W:a') && !out.includes('Door W:b'));
    }
    // Kimi copied wrong closing tags from the last save. Repair only these
    // unambiguous boundaries on display and in the next model input.
    assert(scripts.get(endings).markdownOnly && scripts.get(endings).promptOnly);
    const valid = '<state:entityMem><ent_mem>Eva</ent_mem>\n</state:entityMem>\n'
        + '<state:entity_state><ent_col>∅</ent_col></state:entity_state>\n<state:thoughts>∅</state:thoughts>';
    const typo = valid.replace('</state:entity_state>', '</state:entityState>').replace('</state:entityMem>', '</state:entity_state>');
    assert.equal(apply(endings, typo), valid);
    assert.equal(apply(endings, valid), valid);
    if (pagesUseSharedResponse()) {
        const spaces = '65b69482-de62-555e-8e5b-deaae0ba8162';
        assert(scripts.get(spaces).promptOnly);
        assert(scripts.get(spaces).markdownOnly);
        assert.equal(apply(spaces, '<state:vent>Hi</\nstate:vent>'), '<state:vent>Hi</state:vent>');
        assert.equal(apply(spaces, '</state:unknown> and </\nunknown:vent>'), '</state:unknown> and </\nunknown:vent>');
        assert.match(template, /<track>EP \[id\] \| \[status\] \| \[integer\].*CODE @ end date\/time/);
        assert.match(template, /Four pipes.*PARTIAL @.*Copy closed records unchanged/);
        assert.match(active.get(bootId).content, /stateless greeting counts as zero.*First PLAY → ct=1.*subsequent PLAY add one/);
        assert.match(template, /Other tracks only[\s\S]+?<track>\[name\] \| \[status\]/);
        const intact = '<state:onscreen><ent_on>Eva</ent_on>\n</state:onscreen>\n<state:offscreen_agendas>∅</state:offscreen_agendas>';
        const duplicate = intact.replace('</state:onscreen>', '</state:onscreen_agendas>\n</state:onscreen>');
        assert.equal(apply(endings, duplicate), intact);
        assert.equal(apply(endings, intact), intact);
        const wrongEnd = intact.replace('</state:onscreen>', '</state:onscreen_agendas>');
        assert.equal(apply(endings, wrongEnd), intact);
        const memGood = '<state:entityMem><ent_mem><name>Test</name></ent_mem>\n</state:entityMem>\n<state:entity_state>';
        const memBad = memGood.replace('</state:entityMem>', '</state:entityState>');
        assert.equal(apply(endings, memBad), memGood);
        assert.equal(apply(endings, memGood), memGood);
        const pairGood = '<state:pair><pair>Test</pair>\n</state:pair>\n<state:tracks>';
        const pairBad = pairGood.replace('</state:pair>', '</state\u4e0a\u5e1d:pair>');
        assert.equal(apply(endings, pairBad), pairGood);
        assert.equal(apply(endings, pairGood), pairGood);
        for (const other of [memBad.replace('</ent_mem>', ''), memBad.replace('<state:entity_state>', '<state:vent>'),
            pairBad.replace('</pair>', ''), pairBad.replace('<state:tracks>', '<state:world>'),
            pairBad.replace('\u4e0a\u5e1d', 'Info'), pairBad.replace('<state:pair>', '<state:thoughts>'),
            pairBad.replace('<pair>', '</state:pair><state:other><pair>')]) {
            assert.equal(apply(endings, other), other, 'Repair only an unambiguous ending');
        }
        const invOk = '<state:inv>\n<inv>Watch</inv>\n<titles>∅</titles>\n<status>Fine</status>\n</state:inv>\n<state:story_notes>';
        const invBad = invOk.replace('</status>', '</state:status>');
        assert.equal(apply(endings, invBad), invOk);
        assert.equal(apply(endings, invOk), invOk);
        for (const other of [invBad.replace('<inv>', '<notes>'), invBad.replace('</titles>', ''),
            invBad.replace('<status>', ''), invBad.replace('</state:inv>', ''),
            invBad.replace('<state:story_notes>', '<state:other>'), invBad.replace('Fine', 'Fine</status><other>'),
            'The heading says </state:status>.', '<status>Fine</state:status>']) {
            assert.equal(apply(endings, other), other, 'Repair only the status ending within an intact inventory');
        }
        const notes = '<state:story_notes><heckle>∅</heckle>\n</state:story_notes>\n<state:notebook>';
        const alias = notes.replace('</state:story_notes>', '</state:storyNotes>');
        assert.equal(apply(endings, alias), notes);
        assert.equal(apply(endings, notes), notes);
        for (const other of [alias.replace('</heckle>', ''), alias.replace('notebook', 'vent'), alias.replace('story_notes', 'onscreen'), alias.replace('<heckle>', '</state:story_notes><state:other><heckle>')]) {
            assert.equal(apply(endings, other), other, 'An uncertain ending may not absorb another section');
        }
        const guard = scripts.get('853dc65e-a67f-5859-96e4-0a6714bae950');
        assert(guard.markdownOnly && !guard.promptOnly);
        assert.match(guard.replaceString, /class="pixel-stream-help".*If the response has ended/);

        assert.equal(apply(endings, wrongEnd.replace('</ent_on>', '')), wrongEnd.replace('</ent_on>', ''));
        const vent = '<state:vent>Standing ovation.</state:vent></internal_states>';
        assert.equal(apply(endings, vent.replace('</state:vent>', '</state:vent></state:vent>')), vent);
        const orphan = '<state:vent>A</state:vent></state:vent><state:arc>';
        assert.equal(apply(endings, orphan), orphan);
        const prefix = '<state:entityMem><ent_mem><name>Mina</name><mem>First fact lacks source</mem></ent_mem>';
        const normal = '<ent_mem><name>Lee</name><mem>Second fact | T:12:04 | V:WITNESSED | C:CERTAIN</mem></ent_mem></state:entityMem>';
        const rendered = displayStates(prefix + normal);
        assert.equal(rendered.match(/class="s-card mem-card"/g)?.length, 2);
        assert.equal(rendered.match(/class="mem-entry"/g)?.length, 1);
        assert(rendered.includes('class="mem-fact">Second fact</div>') && !rendered.includes('class="mem-fact">First fact'));
        assert(rendered.indexOf('First fact') < rendered.indexOf('Lee') && rendered.indexOf('Lee') < rendered.indexOf('Second fact'));
        for (const ambiguous of [
            duplicate.replace('</state:onscreen>', '<state:arc>∅</state:arc>'),
            duplicate.replace('</ent_on>', '</ent_on>extra'),
            duplicate.replace('<state:onscreen>', ''),
            duplicate.replace('<state:offscreen_agendas>', ''),
        ]) assert.equal(apply(endings, ambiguous), ambiguous);
    }
    const paired = 'bff45fa6-bc36-46c9-b7e7-fb66ee6c6241';
    assert(scripts.get(paired).markdownOnly && scripts.get(paired).promptOnly);
    assert([...scripts.keys()].indexOf(paired) < [...scripts.keys()].indexOf(thoughtCard.id));
    const answers = '<ent_think><name>Pixel</name><tQ1>A</tQ1><tQ2>B</tQ2><tQ3>C</tQ3>'
        + '<tQ4>One step</tQ4>\n<tQ5>∅</tQ5></ent_think>';
    const mistaken = answers.replace('</tQ4>', '</tQ5>');
    assert.equal(apply(paired, mistaken), answers);
    // A mistyped fifth field is recoverable on screen only when its answer is actually present.
    const shortTag = mistaken.replaceAll('tQ5>', 't5>').replace('</t5>', '</tQ5>');
    const renderThought = text => apply(thoughtCard.id, text);
    assert(renderThought(answers).includes('thought-card'));
    assert.equal(renderThought(shortTag), renderThought(answers));
    assert.equal(renderThought(shortTag.replace('∅', 'Phrase')), renderThought(answers.replace('∅', 'Phrase')));
    const noFifth = shortTag.replace('<t5>∅</t5>', '');
    assert.equal(renderThought(noFifth + answers), noFifth + renderThought(answers));
    const repeated = shortTag.replace('<t5>', '<t5>Extra</t5><t5>');
    assert.equal(renderThought(repeated), repeated, 'Do not merge competing fifth answers');
    assert.equal(apply(paired, answers), answers);
    const compactPair = mistaken.replace('<tQ5>∅', 'Well played.');
    assert.equal(apply(paired, compactPair), answers.replace('∅', 'Well played.'));
    assert.equal(apply(paired, compactPair + mistaken), answers.replace('∅', 'Well played.') + answers);
    const missing = mistaken.replace('<tQ5>∅</tQ5>', '');
    assert.equal(apply(paired, missing), missing, 'No invented answers');
    assert.equal(apply(paired, missing + answers), missing + answers, 'Keep interviews separate');
    if (pagesUseSharedResponse()) {
        const second = answers.replace('Pixel', 'Vera').replace('One step', 'Another');
        for (const index of [1, 2, 3, 4]) {
            for (const wrong of [1, 2, 3, 4, 5]) {
                const typo = answers.replace('</tQ' + index + '>', '</tQ' + wrong + '>');
                assert.equal(apply(paired, typo + second), answers + second, 'Keep all five answers and their owner');
            }
        }
        const lostFourth = answers.replace('</tQ3><tQ4>', '</tQ4>');
        assert.equal(apply(paired, lostFourth), answers);
        assert.equal(apply(paired, answers.replace('</tQ4>', '</tQ3></tQ3></tQ4>')), answers);
        const short = answers.replace('<tQ4>One step</tQ4>', '');
        assert.equal(apply(paired, short), short, 'Never infer absent answers');
        const adjacent = apply(thoughtCard.id, short + second);
        assert(adjacent.startsWith(short) && adjacent.includes('Vera') && adjacent.includes('Another'));
        assert.equal(adjacent.match(/thought-card/g)?.length, 1, 'An incomplete interview never borrows the next answer');
        assert.equal(apply(paired, answers.replace('<tQ5>', '')), answers.replace('<tQ5>', ''), 'Do not interpret free text as an answer');
        assert.match(template, /OOC choices, recaps and case status grant no character knowledge/);
        assert.match(rules, /Protect equivalent clues/);
    }
    for (const text of ['<state:entityMem>∅</state:entity_state><state:entity_state>',
        '<state:entityMem><ent_mem>Eva</ent_mem></state:entity_state><state:world>',
        '<state:entity_state></state:world></ent_col></state:entityState><state:thoughts>']) {
        assert.equal(apply(endings, text), text, 'Do not reconstruct ambiguous sections');
    }
}
// Exercise the real display chain, including legacy interviews and streaming.
const spoilerLabel = '⚠ Spoiler';
const panelStyles = scripts.get('a2a110ca-a2fe-5021-bbb1-504a6e9b70fa').replaceString;
assert(panelStyles.includes('.entity-profile[data-identity-color="∅"]{--identity-palette:var(--ist-muted)}'));
assert.match(panelStyles, /@container ist \(width<=440px\)\{[^@]*\.ist-summary-title\{white-space:normal;overflow-wrap:anywhere;/,
    'The spoiler label must remain readable in narrow message columns');
const wrapper = scripts.get('f053e22c-389d-5ce2-a7ed-ab054e877bac');
assert(!wrapper.promptOnly && !enabledText.includes(spoilerLabel), 'Warning belongs to the display only');
const motive = 'Eva wants to swap shifts';
const oldThought = interview.replace('[name]', 'Eva').replace(/\[[^\n]*?\]/g, '∅');
const partialPanel = world + '<state:thoughts>' + oldThought + '</state:thoughts>'
    + notes.replace(/<motives>.*<\/motives>/, '<motives>' + motive + '</motives>');
const rawPanel = partialPanel + '<state:vent><vent>temporary</vent></state:vent></internal_states>';
function displayStates(input) {
    for (const rule of scripts.values()) {
        if (rule.disabled || !rule.markdownOnly || !rule.placement.includes(2)) continue;
        // A fixed hexadecimal placeholder stands in for each random navigation digit.
        input = input.replace(patterns.get(rule.id), rule.replaceString.replace(/\{\{random::[^}]*\}\}/g, 'a'));
    }
    return input;
}
if (preset.name === 'Vexa-SFW-Dev') {
    // A witness, direct testimony, hearsay and one open consequence survive the display rules.
    const news = 'g:Licht im Turm nach Schließung:knows:{Eva,Mark,Nora} | w2 age0';
    const panel = displayStates('<state:entityMem><ent_mem><name>Eva</name>'
        + '<mem>Licht im Turm | T:17:42 | V:WITNESSED | C:CERTAIN</mem></ent_mem>'
        + '<ent_mem><name>Mark</name><mem>Eva berichtet vom Licht | T:17:48 | V:TOLD_BY | C:PARTIAL</mem></ent_mem>'
        + '<ent_mem><name>Nora</name><mem>Laut Mark hat Eva Licht gesehen | T:17:55 | V:GOSSIP | C:PARTIAL</mem>'
        + '</ent_mem></state:entityMem><state:chekhov><chamber><bullet>' + news + '</bullet></chamber>'
        + '<locked>∅</locked><fired>∅</fired></state:chekhov>');
    assert(panel.includes('<div class="ck-bullet">' + news + '</div>'));
    assert.match(panel, /Licht im Turm.*17:42.*WITNESSED.*CERTAIN.*Eva berichtet vom Licht.*17:48.*TOLD_BY.*PARTIAL.*Laut Mark hat Eva Licht gesehen.*17:55.*GOSSIP.*PARTIAL/s);
    assert.doesNotMatch(panel, /<\/?(?:mem|ent_mem|bullet|state:chekhov|state:entityMem)>/);

    // Preserve all six arc fields for the renderer, even for an incomplete free-play arc.
    const arcBody = template.match(/<state:arc>[\s\S]+?<\/state:arc>/)[0];
    const fields = [...arcBody.matchAll(/<(info|timeline|ki|sho|ten|ketsu)>/g)].map(m => m[1]);
    assert.deepEqual(fields, ['info', 'timeline', 'ki', 'sho', 'ten', 'ketsu']);
    const row = '<beat>E03-B04 | LOCKED | D:E03-B02 | ∅</beat>';
    const sparse = fields.map(tag => '<' + tag + '>' + (tag === 'ten' ? row : '∅') + '</' + tag + '>').join('\n');
    const arcPanel = displayStates('<state:arc>' + sparse + '</state:arc>');
    assert.equal(arcPanel.match(/class="arc-stage"/g)?.length, 4);
    assert(arcPanel.includes('E03-B04') && !arcPanel.includes('arc-beat current'));
    const noMain = displayStates('<state:tracks><main>∅ | ∅ | obj:∅ | 0/0 | pressure:none</main>'
        + '<track>SIDE Kai | offered | ∅ | ∅ | ∅</track></state:tracks>');
    assert(noMain.includes('track-main-card') && noMain.includes('obj:∅') && noMain.includes('track-entry'));
    // The episode uses the current track renderer alongside optional side quests.
    const ep = displayStates('<state:tracks><track>EP E03 | closed | 6 | Fri 17:40 | PARTIAL Fri 17:52</track>'
        + '<track>SIDE Kai | dropped | ∅ | ∅ | ∅</track></state:tracks>');
    assert.equal(ep.match(/class="track-entry"/g)?.length, 2);
    assert(ep.includes('EP E03') && ep.includes('PARTIAL Fri 17:52') && ep.includes('SIDE Kai'));
    // Words in the description are not beat statuses. Only current actions get a marker.
    const options = '<beat>Door | LOCKED | D:A</beat><beat>Key | UNLOCKED | D:∅</beat>';
    assert(!displayStates(options).includes('arc-beat current'));
    const beats = displayStates(options + '<beat>Locked door | ACTIVE | D:∅</beat><beat>Talk | FIRED | D:∅</beat>');
    assert.equal(beats.match(/arc-beat current/g)?.length, 1);
    assert(beats.includes('class="arc-beat current" data-status="ACTIVE">Locked door'));
    assert(beats.includes('class="arc-beat" data-status="LOCKED"'));
    assert(beats.includes('class="arc-beat" data-status="UNLOCKED"'));
    assert(beats.includes('class="arc-beat" data-status="FIRED"'));
}
// Render a current and a legacy bond together. One pair, two independent directions.
const trustRule = scripts.get('ff680f8f-63bc-49bd-9d6d-7fb70d0b1c2b');
assert(trustRule?.markdownOnly && !trustRule.disabled && trustRule.placement.includes(2));
const numbers = ['13,0', '4,0', '12,1', '6,0', '2,0', '3,0', '6,-1', '1,0', '0,0', '0,0', '0,0', '0,0'];
const currentBond = pairSpec.match(/<pair>[\s\S]+?<\/pair>/)[0]
    .replace('[N1]↔[N2]', 'Eva↔Nora').replace('[mode]', 'close-friend').replace('[status]', 'strained')
    .replace(/\[v,a\]/g, () => '[' + numbers.shift() + ']').replace('[emoji-emoji|∅]', '🛡️-👁️');
assert.equal(numbers.length, 0);
const previousBond = currentBond.replace('Eva↔Nora', 'Jan↔Ulli').replace('close-friend', 'warm')
    .replace('<status>status:strained</status>', '<dam>E:s L:o Gate:longing</dam>')
    .replaceAll('🛡️', '🌶️').replaceAll('👁️', '😠');
function openness(names, gate) {
    return '<ent_dam><pair>' + names + '</pair><sluice>E:open L:sealed' + (gate ? ' Gate:' + gate : '')
        + '</sluice><filters>Soc:h' + (gate ? '' : '(2)(3)') + ' Val:c Comp:r Rel:o</filters>'
        + '<misc>clash:— | T:yes</misc><intent>intent:Kaffee trinken</intent></ent_dam>';
}
const directions = '<state:dam>' + openness('Eva→Nora', 'guarded') + openness('Nora→Eva', 'comfortable')
    + openness('Jan→Ulli') + '</state:dam>';
const bonds = '<state:pair>' + previousBond + currentBond + previousBond + '</state:pair>';
if (scripts.has('360a9c24-b2f6-4d85-a43b-c779ff2dfe8b')) {
    const flat = x => displayStates(world + directions + x + '<state:vent>∅</state:vent></internal_states>');
    const countBonds = x => (flat(x).match(/class="s-card bond-card"/g) || []).length;
    const tagged = currentBond.replace('<mode>mode:', '<mode>').replace('<status>status:', '<status>');
    const unlabeled = tagged.replace(/<\/?(?:mode|status)>/g, ' ');
    assert.equal(countBonds(tagged), 1);
    assert.equal(countBonds(tagged.replace('🛡️', '🛡')), 1);
    assert.equal(countBonds(unlabeled), 0);
    assert.equal(countBonds(tagged.replace('🐍', '…')), 0);
    assert.equal(countBonds(tagged.replace('<status>', '<wrong>')), 0);
    assert.equal(countBonds(tagged.replace('<mode>', '<wrong>')), 0);
    assert.equal(countBonds(tagged + previousBond + currentBond), 3);
}
for (const input of [bonds, bonds.replaceAll('\uFE0F', ''), bonds.replace('🛡️-👁️', '👁-🛡️')]) {
    const rendered = displayStates(world + directions + input + '<state:vent>∅</state:vent></internal_states>');
    const cards = type => [...rendered.matchAll(new RegExp('<article class="s-card ' + type + '-card">[\\s\\S]*?</article>', 'g'))].map(m => m[0]);
    const [first, second, old] = cards('dam');
    assert.match(first, />Eva→Nora<[\s\S]*>Gate:guarded</);
    assert.match(second, />Nora→Eva<[\s\S]*>Gate:comfortable</);
    assert(old.includes('(2)(3)') && !old.includes('Gate:'));
    for (const card of [first, second, old]) {
        assert(card.includes('>Breach<') && card.includes('>Compatibility<') && card.includes('Kaffee trinken'));
        assert.deepEqual([...card.matchAll(/data-state="([^"]*)"/g)].map(m => m[1]),
            ['open', 'sealed', '—', 'yes', 'h', 'c', 'r', 'o']);
    }
    const pairs = cards('bond');
    assert.deepEqual(pairs.map(card => card.includes('Trust')), [false, true, false]);
    assert.match(pairs[0], /Gate · longing[\s\S]*Desire <b>13/);
    const fresh = pairs[1];
    for (const text of ['>strained<', '>close-friend<', 'Trust <b>13', 'Distrust <b>6</b><small>acc -1', 'Friendship <b>12</b><small>acc 1']) {
        assert(fresh.includes(text), 'Missing field in relationship card: ' + text);
    }
    assert.doesNotMatch(fresh, /Gate|Desire|Hate|data-channel|\$\d/);
    const wall = fresh.match(/data-wall="([^"]+)"/)[1];
    assert(rendered.includes('[data-axis=🛡️-👁️][data-wall*=' + wall + ']'), 'Missing conflict highlight');
}
const moodCard = template.match(/<ent_on>[\s\S]*?<\/ent_on>/)[0]
    .replace(/<(\w+)>[^<]*<\/\1>/g, (_, tag) => '<' + tag + '>' + ({
        name: 'Eva', parrott: 'ParrotEmotion:[Fear→Nervousness→Dread] | Med', tfdy: 'T2 F1 D3 Y1 | IW1', salience: 'sal:3',
    }[tag] ?? '∅') + '</' + tag + '>');
const onScreen = displayStates('<state:onscreen>' + moodCard + '</state:onscreen>');
assert(onScreen.includes('IW1') && onScreen.includes('[Fear→Nervousness→Dread]') && onScreen.includes('SAL 3'));
assert.doesNotMatch(onScreen, /ParrotEmotion:|SAL sal:/);

if (scripts.has('360a9c24-b2f6-4d85-a43b-c779ff2dfe8b')) {
    const card = moodCard.replace('<end>∅</end>', '<end>At 18:30</end>').replace('<move>∅</move>', '<move>On foot</move>');
    const reversed = card.replace(/(<end>[^<>]*<\/end>)\s*(<move>[^<>]*<\/move>)/, '$2$1');
    assert.notEqual(card, reversed);
    for (const other of [reversed, card.replaceAll('parrott>', 'parrot>'), card.replaceAll('end>', 'agenda_end>')]) {
        assert.equal(displayStates(other), displayStates(card));
    }
    for (const note of ['Wait until tide > 10', '<em>Wait</em> here']) {
        for (const x of [card, reversed]) {
            const row = displayStates(x.replace('On foot', note));
            assert(row.includes('class="os-name">Eva<') && row.includes(note));
        }
    }
    const mistyped = card.replace('</end>', '</move>');
    assert.equal(displayStates(mistyped), displayStates(card));
    const noMove = mistyped.replace('<move>On foot</move>', '');
    assert(!displayStates(noMove).includes('class="os-cap"'), 'A missing move cannot be inferred');
    assert.equal((displayStates(noMove + card).match(/class="os-cap"/g) || []).length, 1);
    const incomplete = card.replace('<end>At 18:30</end>', '');
    const next = card.replace('Eva', 'Jana').replace('On foot', 'By train');
    const on = displayStates('<state:onscreen>' + incomplete + next + '</state:onscreen>');
    assert(on.includes('class="os-name">Jana<') && !on.includes('class="os-name">Eva<'));
    assert.equal((on.match(/class="os-cap"/g) || []).length, 1);
    const away = '<ent_off><name>Test</name><loc>Pier</loc><agenda>Read</agenda><why>Work</why>'
        + '<goal>News</goal><end>Later</end><mood>Calm</mood><tfdy>∅</tfdy><salience>3</salience></ent_off>';
    const lossy = displayStates('<state:offscreen_agendas><ent_off><name>Other</name></ent_off>' + away + '</state:offscreen_agendas>');
    assert(lossy.includes('class="off-name">Test<') && !lossy.includes('class="off-name">Other<'));
    for (const missing of ['', '<fired><bullet>red</bullet></fired>', '<locked>∅</locked><fired>∅</fired>']) {
        const ck = displayStates('<state:chekhov><chamber><bullet>one</bullet></chamber>'
            + '<chamber><bullet>two</bullet></chamber>' + missing + '</state:chekhov>');
        assert.equal((ck.match(/class="ck-section chamber"/g) || []).length, 1);
        assert.equal((ck.match(/class="ck-bullet"/g) || []).length, missing.includes('<bullet>red') ? 3 : 2);
    }
    for (const tag of ['locked', 'fired']) {
        const entries = '<' + tag + '><bullet>first</bullet></' + tag + '><' + tag + '><bullet>last</bullet></' + tag + '>';
        const only = displayStates('<state:chekhov>' + entries + '</state:chekhov>');
        const relevant = only.split('class="ck-section ' + tag + '"')[1].split('</section>')[0];
        assert(relevant.includes('first') && relevant.includes('last'));
        const damaged = displayStates('<state:chekhov><' + tag + '>loose</state:chekhov>');
        assert(!damaged.includes('class="ck-section'));
        assert.equal(displayStates('<' + tag + '>thread</' + tag + '>'), '<' + tag + '>thread</' + tag + '>');
    }
    const notes = '<threads>thread</threads><seeds>seed</seeds><motives>motive</motives>'
        + '<horizon>soon</horizon><GremlinNote>joke</GremlinNote><heckle>aside</heckle>';
    assert(displayStates(notes).includes('class="story-board"'));
    assert.equal(displayStates(notes), displayStates(notes.replaceAll('GremlinNote>', 'gremlin>')));
}

// Off-screen travel keeps the same record format. Verify per-NPC progress and ETA
// through the display chain, including a previous save with a legacy budget.
const offscreen = template.match(/<state:offscreen_agendas>\s*(<ent_off>[\s\S]*?<\/ent_off>)/)?.[1];
assert(offscreen?.includes('departure and destination') && offscreen.includes('Expected arrival'));
function offscreenEntry(name, loc, agenda, end) {
    const fields = { name, loc, agenda, end };
    return offscreen.replace(/<(\w+)>[^<]*<\/\1>/g,
        (_, tag) => '<' + tag + '>' + (fields[tag] ?? '∅') + '</' + tag + '>');
}
const evaTrip = offscreenEntry('Eva', 'Lesesaal', '17:57:30 → Archiv · 30 s', '17:58:30');
const oldTrip = offscreenEntry('Mark', 'Bus', 'Linie 12', 'Budget: 4');
const trips = displayStates('<state:offscreen_agendas>' + evaTrip + oldTrip + '</state:offscreen_agendas>');
assert.match(trips, /class="off-name">Eva<[\s\S]*>Lesesaal<[\s\S]*>17:57:30 → Archiv · 30 s<[\s\S]*>17:58:30</);
assert.match(trips, /class="off-name">Mark<[\s\S]*>Budget: 4</);
assert.doesNotMatch(trips, /<ent_off>|<state:offscreen_agendas>/);

// Use both real invitation templates through the display chain. The invitation
// belongs outside the collapsed panel. A saved SIDE track alone gets no card.
const sideCard = scripts.get('6e8fe1a4-6c54-4021-8c4e-e50cc6f733ee');
assert(sideCard?.markdownOnly && !sideCard.promptOnly && !sideCard.disabled);
assert.deepEqual(sideCard.placement, [2]);
const offeredItem = 'Alex – Senderjacke';
function sideSave(phase, item) {
    const track = '<state:tracks><track>SIDE Kai | ' + phase + ' | ∅ | ∅ | ∅</track></state:tracks>';
    const inv = sampleInv.replace(/<inv>.*<\/inv>/, '<inv>' + item + '</inv>');
    return rawPanel.replace('<state:story_notes>', track + inv + '<state:story_notes>');
}
for (const [label, title] of [['Optionale Nebenhandlung', 'Der Schlüsselbund'], ['Optional side quest', 'The Lost Keys']]) {
    const source = '<pixel_sidequest label="' + label + '">TITLE</pixel_sidequest>';
    assert(arc.includes(source), 'Missing card instruction for ' + label);
    const line = source.replace('TITLE', title);
    const shown = displayStates('Scene\n\n' + line + '\n\n' + sideSave('offered', '∅'));
    assert.equal(shown.split('class="pixel-sidequest"').length, 2);
    assert(shown.includes('>' + label + '</span>') && shown.includes('>' + title + '</span>'));
    assert(shown.indexOf(title) < shown.indexOf(spoilerLabel) && !shown.includes(offeredItem));
    assert(!displayStates('A quote: ' + line).includes('class="pixel-sidequest"'));
    assert(!displayStates(source.replace('TITLE', '<b>unsafe</b>')).includes('class="pixel-sidequest"'));
}
for (const phase of ['active', 'paused', 'dropped', 'closed']) {
    const rendered = displayStates(sideSave(phase, offeredItem));
    assert(rendered.includes('SIDE Kai') && rendered.includes(phase));
    assert(rendered.includes('>' + offeredItem + '</span>') && !rendered.includes('class="pixel-sidequest"'));
}

// An explicit end marker without the final state section is a failed response.
// Never expose or invent its missing fields, and keep genuine streaming intact.
const failedState = scripts.get('77e6b492-a672-4efb-910b-15db31990966');
assert(failedState?.markdownOnly && !failedState.promptOnly && !failedState.disabled);
assert.deepEqual(failedState.placement, [2]);
const warning = 'pixel-save-warning';
const partialMessage = 'Visible scene.\n\n<!-- GFX_START -->\n' + partialPanel + '\n<state:entityMem>';
const openMessage = displayStates(partialMessage);
assert(openMessage.includes('INTERNAL STATES — LOADING') && !openMessage.includes(warning));
for (const suffix of ['\n<!-- GFX_END -->', '</internal_states>\r\n<!--GFX_END-->\n']) {
    const ended = displayStates(partialMessage + suffix);
    assert(ended.startsWith('Visible scene.') && ended.includes(warning));
    assert(!ended.includes(motive) && !ended.includes('LOADING') && !ended.includes('<state:'));
    assert(ended.includes('Spielstand unvollständig') && ended.includes('Regenerate this reply'));
}
const goodMessage = '<!-- GFX_START -->' + rawPanel + '<!-- GFX_END -->';
assert(!displayStates(goodMessage).includes(warning));
for (const input of [partialMessage, goodMessage, partialMessage + '\n<!-- GFX_END -->\nMore prose.',
    partialMessage + goodMessage, partialMessage + '<!-- ART_START -->abc<!-- GFX_END -->',
    '<!-- GFX_START --><div>Prop</div><!-- GFX_END -->']) {
    assert.equal(input.replace(patterns.get(failedState.id), 'unexpected'), input);
}
if (scripts.has('360a9c24-b2f6-4d85-a43b-c779ff2dfe8b')) {
    for (const gap of ['', '\n', '   ', '\r\n   \t\n']) {
        const save = rawPanel.replace('<internal_states>', '<internal_states>' + gap)
            .replace('</internal_states>', gap + '</internal_states>');
        for (const whole of [save, '<!-- GFX_START -->\n' + save + '\n<!-- GFX_END -->']) {
            const scene = displayStates(whole);
            assert(!scene.includes(warning) && scene.includes('class="ist-wrap"'));
        }
    }
    const secrets = [
        rawPanel.replace('<state:world>', '<state:worlds>'),
        rawPanel.replace('<state:world>', ''),
        rawPanel.replace('<state:thoughts>', '</state:vent><state:thoughts>'),
        rawPanel.replace(/<state:world>[\s\S]*?<\/state:world>/, ''),
    ];
    for (const damaged of secrets) {
        const panel = displayStates('Start\n' + damaged + '\nEnd');
        assert(panel.includes(warning) && !panel.includes(motive));
        assert(panel.startsWith('Start') && panel.endsWith('End'));
        const partial = displayStates('Start\n' + damaged.slice(0, damaged.indexOf('<vent>temporary')));
        assert(!partial.includes(motive) && partial.includes('INTERNAL STATES — LOADING'));
        const second = displayStates(damaged + '\nNext\n' + rawPanel);
        assert(second.includes(warning) && second.includes('Next') && (second.match(/ist-summary-title">/g) || []).length === 1);
    }
    const notes = '<threads>test</threads><seeds>seed</seeds><motives>motive</motives>'
        + '<horizon>soon</horizon><GremlinNote>aside</GremlinNote><heckle>∅</heckle>';
    const other = '<state:story_notes>' + notes.replace('<motives>motive</motives>', '') + '</state:story_notes>';
    const together = displayStates(other + '<state:story_notes>' + notes.replace('test', 'last') + '</state:story_notes>');
    assert.equal((together.match(/class="story-board"/g) || []).length, 1);
    assert(together.includes('class="s-v">last</span>'));
}
const consoleView = displayStates(rawPanel);
const bar = consoleView.match(/<details class="ist-wrap"[^>]*><summary>([\s\S]*?)<\/summary>/);
assert(bar && !bar[0].split('>')[0].includes(' open') && bar[1].includes(spoilerLabel),
    'Internal States must start collapsed with a visible spoiler warning');
assert(bar[1].includes('Hall') && !bar[1].includes(motive) && consoleView.includes(motive),
    'Keep hidden motives in the expandable panel only');
assert(consoleView.includes('thought-card') && consoleView.includes('name="ist-section-' + 'a'.repeat(32) + '"'),
    'Legacy interview or tab navigation no longer renders');
assert(!displayStates(partialPanel).includes(motive), 'An unfinished panel exposed the hidden motive');

const vent = scripts.get('49a4384a-7737-59e7-9b80-18b0d25cf6f6');
assert(vent?.promptOnly && !vent.disabled && vent.placement.includes(2),
    'Vent cleanup must be active on assistant messages in the prompt');
const sample = 'scene<state:vent><vent>temporary</vent></state:vent>notes';
const cleaned = sample.replace(patterns.get(vent.id), vent.replaceString);
assert.equal(cleaned, 'scene<state:vent><vent></vent></state:vent>notes');

// Simulate the depth filters on a synthetic single-character chat. The paired rules
// insert a temporary comparison string, then remove it on that same message.
const pauseRules = ['ecc3d76c-8a1b-4746-8a56-855040fae86e', 'e5b930a6-f622-4ea6-92da-58061319f8f6'];
const ids = [...scripts.keys()];
const first = ids.indexOf(pauseRules[0]);
assert.deepEqual(ids.slice(first, first + 2), pauseRules, 'Keep the two pause rules together and in order');
const cleaners = ['1a801217-6854-5946-9638-e608cda0e2c3', '133c1f1b-1fab-5235-9b44-5934383b8a70'];
const stateRules = [...cleaners, ...pauseRules].map(id => {
    const rule = scripts.get(id);
    assert(rule?.promptOnly && !rule.markdownOnly && !rule.disabled, 'Inactive prompt-only cleanup: ' + id);
    assert.deepEqual(rule.placement, [2]);
    assert.deepEqual([rule.minDepth, rule.maxDepth], cleaners.includes(id) ? [5, null] : [3, 4]);
    return rule;
});
function filterStates(input, depth, latest) {
    for (const rule of stateRules) {
        if (depth < rule.minDepth || (rule.maxDepth !== null && depth > rule.maxDepth)) continue;
        input = input.replace(patterns.get(rule.id), () =>
            rule.replaceString.replace('{{lastCharMessage}}', () => latest));
    }
    return input;
}
// In Pixel [D] is a correction. Type sorting could evict the newest entry.
if (preset.name === 'Vexa-SFW-Dev') {
    const notebook = entries => '<state:notebook>\n' + entries.map(note => '<ent>' + note + '</ent>\n').join('') + '</state:notebook>';
    const mixed = ['[D] 18 Uhr', '[R] a', '[T] b', '[D] c'];
    const overflow = [mixed[0], ...Array.from({ length: 20 }, (_, i) => '[R] old ' + i)];
    const cleanBook = (entries, depth) => {
        let input = '<internal_states>' + notebook(entries) + '</internal_states>';
        for (const rule of scripts.values()) {
            if (rule.disabled || !rule.promptOnly || !rule.placement.includes(2)
                || depth < rule.minDepth || (rule.maxDepth !== null && depth > rule.maxDepth)) continue;
            const fmt = rule.replaceString.replace('{{lastCharMessage}}', 'OOC: hold');
            input = input.replace(patterns.get(rule.id), fmt);
        }
        return input;
    };
    for (const depth of [0, 1, 3]) {
        for (const list of [mixed, overflow.slice(0, 20), overflow]) {
            assert.equal(cleanBook(list, depth), '<internal_states>' + notebook(list.slice(0, 20)) + '</internal_states>',
                'Keep the newest twenty notes in source order at depth ' + depth);
        }
    }
}
const afterControl = filterStates(sideSave('active', offeredItem), 3, 'OOC: Nebenquest beendet.');
assert(afterControl.includes('SIDE Kai | active') && afterControl.includes(offeredItem),
    'Keep the last playable state available to boot after an OOC cancellation');
const resumed = filterStates(rawPanel.replace(patterns.get(vent.id), vent.replaceString), 3, 'OOC: thanks');
assert(resumed.includes(motive) && !resumed.includes('temporary') && !resumed.includes(spoilerLabel),
    'After a pause, keep Story Notes without Vent or display markup');
const state = world + '\n<state:vent><vent></vent></state:vent></internal_states>';
const scene = 'Play\n<!-- GFX_START -->\n' + state + '\n<!-- GFX_END -->';
const next = scene.replace('<ct>1', '<ct>2');
const prose = scene.replace(state, '');
for (const depth of [0, 1, 2]) assert.equal(filterStates(scene, depth, next), scene);
for (const depth of [3, 4]) {
    assert.equal(filterStates(scene, depth, next), prose);
    assert.equal(filterStates(scene, depth, 'Play\n' + state), prose);
    assert.equal(filterStates(scene, depth, 'OOC: keep this private $1 {{user}}'), scene);
    assert.equal(filterStates(scene, depth, 'Example\n' + state + '\nEnd example'), scene);
    assert.equal(filterStates('No state', depth, next), 'No state');
    assert.equal(filterStates(scene + 'between' + scene, depth, 'Pause'), scene + 'between' + scene);
}
assert.equal(filterStates(scene, 5, 'Pause'), prose);
assert.equal(filterStates('Play' + state.replace('\n', ''), 6, 'Pause'), 'Play');

// Check typography across the entire palette. Standalone sound effects keep their own scale.
const dialogue = active.get('01a138a1-2123-7011-8c18-bcc9782fa701').content;
const palette = [...dialogue.matchAll(/(#[A-F0-9]{6}) ([a-z]+)(?=\s*\||\s*$)/gm)];
assert.equal(palette.length, 16);
for (const [, hex, tag] of palette) {
    for (const suffix of ['', ':steady', ':whisper', ':bite', ':tremble', ':heavy', ':stretch', ':echo', ':fracture']) {
        const name = tag + suffix;
        const line = displayStates('<' + name + '>„Bleib da.“</' + name + '>');
        assert(line.startsWith('<font color="' + hex + '"><span') && line.endsWith('>„Bleib da.“</span></font>'), name);
        assert.deepEqual(line.match(/font-size:[^;"]+/g), ['font-size:inherit'], name);
    }
}
assert.match(displayStates('<whisper>„Still.“</whisper>'), /font-size:inherit/);
assert.match(displayStates('<heavy>KLANG</heavy>'), /font-size:1\.12em/);
assert.equal(displayStates('„Bleib da.“'), '„Bleib da.“');
// An unidentified voice can arrive wrapped in sound tags despite the prompt.
// Strip only complete quoted spans, retaining the scale of genuine sound effects.
const plainQuotes = scripts.get('3510b942-66b2-42f3-9166-84e60e742d84');
assert(plainQuotes?.markdownOnly && !plainQuotes.promptOnly && !plainQuotes.disabled);
if (pagesUseSharedResponse()) {
    for (const [box, size] of [['div', '14pt'], ['span', '28px'], ['div', '85%'], ['span', '1.8rem']]) {
        const styled = '<' + box + ' style="font-size:' + size + ';">';
        const end = '</' + box + '>';
        const spoken = '<orchid>„Stopp.“</orchid>';
        assert.equal(displayStates(styled + spoken + end), displayStates('<' + box + '>' + spoken + end));
        assert.equal(displayStates(styled + 'Heading' + end), styled + 'Heading' + end);
        for (const raw of [styled + spoken + ' extra' + end, styled.replace(';">', ';color:red;">') + spoken + end]) {
            assert(displayStates(raw).includes('font-size:' + size), 'Leave unrelated styling alone');
        }
    }
}
for (const quote of ['„Bleib da.“', '»Bleib da!«', '"Stay here."', '“Stay here.”', '« Reste ici. »']) {
    for (const effect of ['heavy', 'stretch', 'echo', 'fracture']) {
        assert.equal(displayStates('<' + effect + '>' + quote + '</' + effect + '>'), quote);
        assert.equal(displayStates('<stretch><' + effect + '>' + quote + '</' + effect + '></stretch>'), quote);
    }
}
assert.match(displayStates('„Bleib da.“ <echo>da …</echo>'), /^„Bleib da.“ <span[^>]*>da …<\/span>$/);
const liteId = '01a138a1-2123-7010-95c1-e9efa5822d89';
const lite = prompts.get(liteId);
assert(!order.get(liteId).enabled && !lite.enabled && lite.name.includes('Lite Dialogue'));
assert.match(lite.content, /<font color="#8FA8FF">"Speech\."<\/font>/);
assert.match(lite.content, /Until a voice is identifiable[\s\S]+Resume that color on recognition/);
assert.match(lite.content, /<fontColor>[\s\S]+palette word and #HEX/);
assert.deepEqual([...lite.content.matchAll(/(#[A-F0-9]{6}) ([a-z]+)(?=\s*\||\s*$)/gm)].map(m => m[0]),
    palette.map(m => m[0]), 'Lite and standard must share the same color mapping');
assert(!dialogue.includes('pallette') && !lite.content.includes('pallette'));
assert.match(active.get(tailId).content, /Apply <colors> only to recognized audible speech/);
assert(!active.get('01a1af5f-4c01-7000-b078-087fa4799a47').content.includes('<periwinkle:'),
    'Keep dialogue suffix examples in the standard color prompt');
assert.match(dialogue, /Until a voice is identifiable[\s\S]+Resume that color on recognition/);
assert.match(voices.get('de'), /Nominativ.*Genitiv.*Dativ.*Akkusativ.*Für wen\?/);

// One rendered exchange with every palette slot in use and one extra speaker.
const crowded = palette.map(([,, tag], n) => '<' + tag + '>„' + (n + 1) + '“</' + tag + '>').join(' ') + ' „17.“';
const rendered = displayStates(crowded);
assert.deepEqual([...rendered.matchAll(/<font color="(#[0-9A-F]{6})">/g)].map(m => m[1]), palette.map(m => m[1]));
assert(rendered.endsWith('</font> „17.“'));
if (preset.name === 'Vexa-SFW-Dev') {
    for (const mode of [dialogue, lite.content]) {
        assert.match(mode, /identifiable to the PC[\s\S]+Leave earlier quotes unchanged/);
        assert(mode.includes('All ' + palette.length + ' colors assigned → additional speakers use plain uncolored quotes'));
        assert(mode.includes('<fontColor>∅</fontColor>'));
        assert.match(mode, /New colors only for recognized audible leads and VIPs.*hidden role alone earns no color/);
        assert(mode.includes('On promotion start at the first eligible line.'));
    }
    assert.match(template, /<fontColor>\[[^\n]*∅ until eligible or if palette full\]<\/fontColor>/);
}

const smsRow = '<vexa_msg from="Regie" time="—">Fach 07-B &amp; &lt;2&gt;</vexa_msg>';
const smsTest = '<vexa_sms title="A &amp; B">' + smsRow + '</vexa_sms>';
for (const swap of [false, true]) {
    const attrs = swap ? 'time="—" from="Regie"' : 'from="Regie" time="—"';
    const msg = displayStates(smsTest.replace('from="Regie" time="—"', attrs));
    assert(msg.includes('vxp-sms') && msg.includes('<b>Regie</b><time>—</time>'));
    assert(msg.includes('>Fach 07-B &amp; &lt;2&gt;</span>') && !msg.includes('<vexa_'));
    const mail = displayStates('<vexa_email title="A &amp; B" ' + attrs + '>07-B\nZeile 2</vexa_email>');
    for (const t of ['vxp-email', '>A &amp; B<', '>Regie<', '>—<', '>07-B\nZeile 2<']) assert(mail.includes(t));
}
for (const malformed of ['<vexa_msg time="a" time="b">x</vexa_msg>',
    '<vexa_email from="x" title="a" title="b">x</vexa_email>', '<vexa_audio title="A"><i>x</i></vexa_audio>']) {
    assert.equal(displayStates(malformed), malformed);
}
const tape = '<vexa_audio title="Band 7">Bleib da.</vexa_audio>';
const actionTest = '<vexa_action title="Das Schott sinkt">80 cm</vexa_action>';
const trophyTest = '<vexa_trophy title="Unauffällig">Alle drehen sich um.</vexa_trophy>';
const cards = displayStates([tape, actionTest, trophyTest].join('\n\n'));
for (const phrase of ['vxp-audio', 'Band 7', '>Bleib da.<', 'px-action', 'Das Schott sinkt', '80 cm',
    'px-trophy', 'Unauffällig', 'Alle drehen sich um.']) assert(cards.includes(phrase));
assert.doesNotMatch(cards, /<vexa_|<(?:button|audio|script|iframe)\b|https?:|\$\d/i);
const gloss = 'Die <vexa_lore term="Blaustunde">Nach den blauen Tickets.</vexa_lore> legt am **Oststeg** ab.';
for (const before of ['', smsTest + '\n', tape + '\n', actionTest + '\n\n']) {
    const snippet = displayStates(before + gloss);
    assert.match(snippet, /<div class="vxl-prose" markdown="1">[\s\S]*class="vxl-trigger">Blaustunde<[\s\S]*\*\*Oststeg\*\*/);
}

const artRule = scripts.get('d6338d76-fc19-5fdf-ac61-c0042a80a8d0');
assert(artRule.promptOnly && !artRule.markdownOnly && !artRule.disabled && artRule.minDepth === 3);
const stripArt = t => t.replace(patterns.get(artRule.id), artRule.replaceString);
const retained = [smsTest, tape, actionTest, gloss, scene].join('\n\n');
for (const marker of ['GFX', 'ART']) {
    const start = '<!-- ' + marker + '_START -->';
    const end = '<!-- ' + marker + '_END -->';
    for (const css of ['font-family:Arial', 'display:grid', 'background:#120915']) {
        const open = start + '\n<div style="' + css + '"><div>Art</div></div>\n';
        const art = open + end;
        assert.equal(stripArt(art + retained + art), retained);
        assert.equal(stripArt(open + 'Text\n' + scene + art), open + 'Text\n' + scene);
        assert.equal(stripArt(open + '<div>' + smsTest + '</div>' + end), open + '<div>' + smsTest + '</div>' + end);
        assert.equal(stripArt(open + '<div>' + state + '</div>' + end), open + '<div>' + state + '</div>' + end);
    }
}
console.log('OK: %d definitions, %d active in normal play, %d in quiet (incl. %d markers), %d settings, %d regex rules (%d enabled).',
    prompts.size, play.length, quiet.length, markers.length, assigned.size, scripts.size,
    [...scripts.values()].filter(rule => !rule.disabled).length);
