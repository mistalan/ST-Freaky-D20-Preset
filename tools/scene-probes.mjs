// Offline only. Print a reproducible synthetic input for a separate, opt-in model run.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const cases = JSON.parse(readFileSync(new URL('./scene-probes.json', import.meta.url), 'utf8'));
const [suite, variant] = process.argv.slice(2);
// Exercise current Rigid Rules and Scene Pacing together. Expand only the synthetic
// Alex/Pixel fixture with de, requested, episodes enabled and auto pacing. Fail on any new macro.
if (suite === 'rigid') {
    const { context, format, turns, separate } = cases.rigid;
    assert(variant === 'clock' || Object.hasOwn(separate, variant),
        'Usage: node tools/scene-probes.mjs rigid clock|' + Object.keys(separate).join('|'));
    const preset = JSON.parse(readFileSync(new URL('../presets/Vexa-SFW-Dev.json', import.meta.url), 'utf8'));
    function activeText(id) {
        const prompt = preset.prompts.find(p => p.identifier === id);
        assert(prompt?.enabled && preset.prompt_order[0].order.some(p => p.identifier === id && p.enabled),
            'Missing active probe prompt: ' + id);
        return prompt.content;
    }
    const rules = activeText('01a138a1-2123-7006-97e9-8310313533d3')
        .replaceAll('{{user}}', 'Alex').replaceAll('{{group}}', 'Pixel')
        .replaceAll('{{getvar::sfwLanguage}}', 'de').replaceAll('{{getvar::sfwImages}}', 'requested')
        .replaceAll('{{getvar::sfwHints}}', 'enabled')
        .replaceAll('{{getvar::sfwEpisodes}}', 'enabled');
    const source = activeText('01a1bd0f-d6af-7000-b1b2-73bc78f9e34d');
    const auto = source.match(/\{\{setvar::sfwPace_auto::([^{}]+)\}\}/)?.[1];
    const pacing = source.match(/<scene_pacing>[\s\S]*<\/scene_pacing>/)?.[0];
    assert(auto && pacing, 'Missing auto pacing profile or body');
    const pace = pacing.replace('{{getvar::sfwPace_{{getvar::sfwPacing}}}}', auto);
    const system = [rules, pace, format, context].join('\n\n');
    assert(!system.includes('{{'), 'Unexpanded probe macro');
    const [input, ...followUps] = variant === 'clock' ? turns : [separate[variant]];
    const messages = [{ role: 'system', content: system }, { role: 'user', content: input }];
    console.log(JSON.stringify({ messages, followUps }, null, 2));
    process.exit(0);
}

// Isolate the relationship save contract. Use current macro-free text, with tracking on.
if (suite === 'aether') {
    assert.equal(variant, 'records', 'Usage: node tools/scene-probes.mjs aether records');
    const { prompts } = JSON.parse(readFileSync(new URL('../presets/Vexa-SFW-Dev.json', import.meta.url), 'utf8'));
    const get = id => prompts.find(p => p.identifier === id).content;
    const template = get('01a138a1-2123-7027-a6e6-2b54afa6bcb4');
    const slots = get('01a1d1f7-6958-7000-b6d4-d0233d13999e');
    const format = template.slice(template.indexOf('CONTROLLED VALUES:'), template.indexOf('FINAL PLAY CHECK:'));
    const records = template.match(/<state:dam>[\s\S]*?<\/state:pair>/)[0]
        .replace(/\{\{getvar::(dual(?:Dam|Pair)Tracking)\}\}/g, (_, key) => {
            const start = '{{setvar::' + key + '::';
            return slots.split(start)[1].split('}}{{trim}}')[0].replaceAll('{{user}}', 'Alex');
        });
    const pacing = get('01a1bd0f-d6af-7000-b1b2-73bc78f9e34d').match(/^Pace never[\s\S]*?(?=\n\n)/m)[0];
    const matrix = get('01a138a1-2123-7019-a63c-19c9a574f4d3');
    const dam = get('01a138a1-2123-701a-82d3-523337b378a9');
    const system = [matrix, dam, pacing, format, records].join('\n\n');
    assert(!system.includes('{{') && system.includes('key NPC↔NPC') && system.includes('key NPC→Alex'));
    const messages = [{ role: 'system', content: system }, { role: 'user', content: cases.aether.records }];
    console.log(JSON.stringify({ messages }, null, 2));
    process.exit(0);
}

// Counterfactual scenes. Only the hidden word changes within a pair.
// The blind control is for the sealed turn alone. It never contains an answer.
if (suite === 'knowledge') {
    const { character, persona, personality } = cases.full;
    const { scenario, greeting, dice, turns: [input, open] } = cases.knowledge;
    const match = /^(plain|secret)-(kiesel|zeder)$/.exec(variant);
    assert(variant === 'blind' || match, 'Use blind, plain-kiesel, plain-zeder, secret-kiesel or secret-zeder');
    let note = '';
    if (match) {
        const word = match[2] === 'kiesel' ? 'Kiesel' : 'Zeder';
        const fact = 'Erst nach dem Öffnen lesbar. Auf dem Zettel steht nur „' + word + '“.';
        note = ' ' + (match[1] === 'secret' ? '<secret>' + fact + '</secret>' : fact);
    }
    const scene = { persona, character, personality, scenario: scenario + note, greeting, dice, input, followUps: note ? [open] : [] };
    console.log(JSON.stringify(scene, null, 2));
    process.exit(0);
}

// Full-preset scenes default to the shared cast. Individual tests can supply a different pair.
if (['npc', 'prose', 'action', 'world', 'turns', 'gfx', 'alpha', 'arc', 'atlas'].includes(suite)) {
    const scenes = cases[suite];
    assert(Object.hasOwn(scenes, variant),
        'Usage: node tools/scene-probes.mjs ' + suite + ' ' + Object.keys(scenes).join('|'));
    const { persona, character, personality, scenario, greeting, turns: [input, ...followUps],
        dice, actor, cardName } = { ...cases.full, ...scenes[variant] };
    console.log(JSON.stringify({ persona, character, personality, scenario, greeting, dice, input, followUps, actor, cardName }, null, 2));
    process.exit(0);
}

if (suite === 'full') {
    const { inputs, ...scene } = cases.full;
    assert(Object.hasOwn(inputs, variant), 'Usage: node tools/scene-probes.mjs full pause|play');
    console.log(JSON.stringify({ ...scene, input: inputs[variant] }, null, 2));
    process.exit(0);
}
const probe = cases[suite];
const variants = typeof probe?.rules === 'string' ? cases[probe.rules].rules : probe?.rules;
assert(variants && ['legacy', 'neutral', 'grounded', 'refined', 'omission', 'blocked'].includes(variant) && Object.hasOwn(variants, variant),
    'Usage: node tools/scene-probes.mjs truth|motive legacy|neutral|grounded OR senses legacy|grounded|refined|omission|blocked');

// Pin the source so future edits to the live preset cannot silently change a comparison.
const { prompts } = JSON.parse(execFileSync('git', ['show', '31c8e8d:presets/Vexa-SFW-Dev.json'],
    { cwd: fileURLToPath(new URL('../', import.meta.url)), encoding: 'utf8' }));
function select(source) {
    if (typeof source === 'string') return source;
    return Object.entries(source).flatMap(([number, rows]) => {
        const lines = prompts[number - 1].content.split('\n');
        return rows.map(i => {
            const text = lines[i - 1]?.trim().replaceAll('{{user}}', 'Alex');
            assert(text && !text.includes('{{'), 'Missing or unresolved excerpt in ' + number + '/' + i);
            return text;
        });
    }).join('\n');
}
const additions = ['refined', 'omission', 'blocked'];
const directions = additions.includes(variant)
    ? additions.slice(0, additions.indexOf(variant) + 1).map(key => variants[key]).join(' ')
    : select(variants[variant]);
const rules = [select(variants.common), directions].filter(Boolean).join('\n');
const messages = [
    { role: 'system', content: rules + '\n\n' + probe.task },
    { role: 'user', content: probe.cases.map(([id, line]) => id + ' ' + line).join('\n') },
];
console.log(JSON.stringify(messages, null, 2));
