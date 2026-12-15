// Offline only. Print a reproducible synthetic input for a separate, opt-in model run.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const cases = JSON.parse(readFileSync(new URL('./scene-probes.json', import.meta.url), 'utf8'));
const [suite, variant] = process.argv.slice(2);
// Exercise current Rigid Rules and Scene Pacing together. Expand only the synthetic
// Alex/Pixel fixture with de, requested and auto. Fail on any new macro.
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
        .replaceAll('{{getvar::sfwLanguage}}', 'de').replaceAll('{{getvar::sfwImages}}', 'requested');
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

// Full-preset scenes share the cards. Action and world scenes supply their own fixed dice.
if (['npc', 'prose', 'action', 'world', 'turns'].includes(suite)) {
    const scenes = cases[suite];
    assert(Object.hasOwn(scenes, variant),
        'Usage: node tools/scene-probes.mjs ' + suite + ' ' + Object.keys(scenes).join('|'));
    const { persona, character, personality } = cases.full;
    const { scenario, greeting, turns: [input, ...followUps], dice = cases.full.dice } = scenes[variant];
    console.log(JSON.stringify({ persona, character, personality, scenario, greeting, dice, input, followUps }, null, 2));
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
