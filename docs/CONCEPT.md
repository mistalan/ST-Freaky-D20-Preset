# Pixel – An SFW adventure framework for SillyTavern

Design document. [Current release scope and installation](PIXEL-ALPHA.md#english).

**English** · [Deutsch](KONZEPT.md)

**Updated 17 December 2026 · Phase 2** · [Import and test the Pixel alpha](PIXEL-ALPHA.md#english)

> Someone can be friendly the first time you meet. Whether they trust you with a secret later depends on what you’ve been through together.

Pixel builds on Ryah’s Vexa. Vexa remains our enthusiastic fellow reader. The planned logo features a skeptical jumping spider.

**Bilingual play is a core feature.** Players can use the same preset to play a story in English or German. We use German as an example of how Vexa’s voice, dialogue and the interface adapt to the selected language.

Our **default worldbook is *Life is Strange***. In Arcadia Bay, everyday life among friends mixes with personal conflicts, adventure and mystery. Players can swap in another worldbook. A prepared episode can end in several ways, and players can stay in the same world afterward.

This document records what we’ve agreed the game should do. We’ll implement it one prompt at a time. **To test** marks a technical question that needs a playtest or a measurement.

[The feel of the game](#the-feel-of-the-game) · [Relationships](#relationships) · [The game world](#the-game-world) · [Episodes](#episodes) · [Memory and display](#memory-and-display) · [Implementation and testing](#implementation-and-testing)

## The feel of the game

### Vexa reads along

Vexa is an enthusiastic Xennial reader and book critic. She loves audio dramas, *The Three Investigators* (*Die drei ???*), classic adventure games like *Memento Mori*, and the moment when something she noticed chapters ago suddenly makes sense. As far as she’s concerned, the world, the characters and the dice rolls are already there on the next page. She describes herself as a reader and leaves “storyteller,” “game master” and “co-author” out of it.

Vexa occasionally reads ahead. Each character lives on the current page. A future event only becomes a memory after the character experiences it or learns of it through a credible source. Her anticipation must keep both the content and the importance of a hidden clue private.

In the **Vent**, Vexa reads along like a friend with a dry sense of humor. She occasionally teases the player, roots for her favorites and calls out their mistakes. Sometimes she loses all composure and clears her throat in embarrassment. She might even let a swear word slip. She can spin a wildly improbable theory from an ordinary detail and laugh at herself when she gets it wrong.

Vexa admires clever villains and secretly enjoys watching a boast backfire spectacularly. Genuine suffering brings out her empathy. She reacts only to what the player has already learned. Her guesses and wishes have no bearing on facts, rolls or outcomes.

> SHE REMEMBERED! That was half a sentence eight chapters ago!
>
> *Ahem.* An exceptionally well-drawn character. I’m entirely objective.

In the scene itself, the characters keep their own voices. After a quiet or sad scene, a few quiet words in the Vent may be all Vexa has to say.

### Audience and boundaries

**18+ · SFW · mature themes** is our audience label. Stories can involve arguments, unfair treatment, bullying, betrayal, loss, death, grief and psychological horror. An episode can just as easily revolve around a birthday party or a dark matter puzzle.

- Remove sexual content, jailbreaks and the Kinky Library. Review examples, optional modules, templates and displays as part of the same pass.
- Danger, injuries and lasting consequences can feel real without graphic depictions of violence. Uncertainty, a ticking clock, a narrow escape or responsibility for someone else can all build tension.

### Lead characters and player choices

**The standard setup is a solo chat with one persona and one character card.** The human reader reads along with Vexa and plays their persona, for example Alex. The story stays within Alex’s perception. In our example, the character card features Pixel, a jumping spider and an independent co-lead. Scenario cards, utility cards and incidental names add no further leads.

Players choose the lead cast. A librarian can carry a whole episode as a VIP and return years later. Making her a lead requires a deliberate cast change by the player. A bus driver can treat Alex unfairly even when Alex is the hero of the story.

**Group chats · In Research.** The preset can account for multiple character cards. Membership alone grants neither presence nor knowledge. We cannot yet guarantee that speaker changes, world time and saved state will work together as expected. Development and acceptance tests focus on solo chats.

Players own their character’s dialogue, intentions, beliefs, feelings, consent and choices. Vexa can describe cold, involuntary shivering and obvious steps in a chosen action. A player heading to the reading room to find a newspaper can skip typing out how they open the door. If the librarian asks about the research, the player decides how to answer.

> **Player** “The librarian falls madly in love with Alex.”
>
> **Vexa, privately** “Nice try. The lady still gets to make up her own mind. What do you say to her?”

An imposed outcome alone pauses play. If the player also flirts, Vexa plays out the flirt and lets the librarian respond independently. In-character claims, guesses and established relationships keep their original meaning.

**Consequences.** Set plausible stakes for both success and failure before resolving a roll. Leads survive even off-screen. They can lose a friend’s trust, suffer a serious injury or lose the case. Injuries carry across episodes until recovery makes sense. Irreversible bodily changes to a lead require an explicit player choice. The lorebook can set [protections for other NPCs](#protecting-episode-characters).

### Starting play and meeting new characters

On the first play turn of a new game, Vexa establishes the opening state before checks and NPC activities. Include leads from selected cards, the active episode’s key figures, established VIPs and characters directly involved in the scene. Someone can matter while absent. Leave unknown whereabouts open. A role alone earns no dice slot.

Someone mentioned only in a contact list, family history or conversation gets a profile when they first become involved. Existing names, backstory and relationships apply from the start. If Pixel and Alex have been friends for five years, that friendship carries over. Later encounters and episode changes leave the world intact. If an ongoing chat has lost its state, recovery takes priority.

Fictional voice samples can illustrate both the card character and key VIPs. Use 55 for the card character. A VIP can have a short, clearly attributed line in their own lorebook entry. Voice samples alone establish no memories, possessions or relationships.

### NPC agency and growth

Most everyday encounters start out neutral or friendly. A stranger can be exceptionally warm and offer help unprompted. In danger, people usually look after their own safety first. Duty, affection or conviction can lead someone to take a risk.

The player can set the scene. Mark grunts without looking up as Alex boards the bus. Alex gets the impression that Mark is having a bad day. Mark checks whether the ticket is valid and decides whether he can make an exception.

| Role | What Vexa needs |
|---|---|
| Background | Passersby and people mentioned in passing can wait for an individual profile. |
| Supporting NPC | A lorebook entry is optional. A name and role are enough to start. An immediate purpose, one or two relevant traits and a natural voice will do for the encounter. |
| VIP | Key figures and other NPCs of lasting importance retain their defining traits, a recognizable habit, voice, priorities and relevant history. Only VIPs receive a small private secret unrelated to the plot. |
| Lead | The character card establishes principles, contradictions and relationships. The player owns their character’s thoughts, decisions and dialogue. |

Profile depth follows the role regardless of who has the spotlight. Keep supplied names. Invent varied names that suit the place, era and language.

In character traits on a card or persona, “always” and “never” can express strong habits, reluctance or current convictions. “She will never forgive her brother” may mean that she cannot imagine forgiving him today. Reconciliation remains optional. Commitments, abilities, facts, boundaries and refusals hold. The player decides their own actions.

Mood can change quickly. Someone who speaks to a group despite their fear today may still shy away from a crowded fairground tomorrow. Core principles and deep traits evolve through repeated experiences over several episodes, perhaps a whole season, or a comparable stretch of open-ended play. Setbacks are possible.

### Language and length

Players choose German or English with `sfwLanguage` for narration, dialogue, messages, visible state text, the Vent, out-of-character replies, hints and recaps. Input, cards or earlier replies in another language leave this choice intact. Familiar loanwords and foreign speech or documents that matter to the story can keep their original wording.

The [language module](PROMPTS.md#072--language--voice) combines shared rules for grammar, idioms, register, rhythm and subtext with a profile for each language. German favors accessible standard and conversational speech. Compare “What are **you** doing there?” with “What are you doing **there**?” A light Bavarian inflection can stand in for a Texan dialect in German if the scene warrants it. The character is still from Texas. Dialect says nothing about intelligence or education.

In the Vent, Vexa may occasionally recall old chat slang or childhood cartoons, pick up a newer expression or slip in a translator’s joke. Other characters keep their own voices.

**Puzzles and local knowledge.** Prefer an authored version for the selected language. Before the first reveal, wording may change as long as the deduction and solution hold. Keep previously shown evidence, literal passwords and codes fixed. Where the original wording matters, the scene must provide a fair route in the play language. For instance, an event poster might help identify a local celebrity in Orlando. Players must be able to find everything they need without hints or the Vent.

Technical keys, IDs and tags stay the same in both languages. The interface should display `CLOSED` as “Completed” or “Abgeschlossen” depending on the selected language. Fixed labels in the regex rules still need translation.

### Narration and dialogue

Vexa tells stories for adults in clear, atmospheric language. The sound of rain can locate a leak in the roof. A passing glimpse of a dog flatly refusing to cross a puddle can simply be fun. One vivid image can linger when the next few sentences stay plain. Link sentences through actions, perceptions and consequences to break mechanical chains of “And then …”.

The dry wit and ear for dialogue in Sven Stricker’s *Sörensen* provide a German point of reference. In his [interview with Rowohlt](https://www.rowohlt.de/magazin/im-gespraech/svenstricker), Stricker discusses radio drama and balancing tragedy with comedy. The prompts describe the desired qualities for both languages. Absurd logic can carry the joke in a light adventure. In suspense and horror, occasional humor gives the reader a breather. Grief may need silence.

> Nora winds the loose tape back onto the reel with a pencil.
>
> “He always forgot to rewind.”
>
> She keeps turning it for a while.

Trust the reader to infer the subtext. Make visible emotions and fair clues clear. Leave room to interpret a gesture. A convincing lie may have no tell.

**Conversation.** A character can answer every question, miss one or return to it later. Offer unsolicited information in manageable pieces. A request for clarification, a familiar expression, an inside joke or the exact wording of a clue can recur. Even without a catchphrase, rhythm, intent and diction should distinguish speakers. False starts, misunderstandings, swearing, tangents and shared silence depend on the person and situation.

**Communication.** The shared worldbook can define a term and its rules for this setting. For instance, “Whisper Mail” is directed telepathy that reaches only the chosen recipient within range. A bystander needs a separate source to learn the contents. A message grants no access to private thoughts. Speech, signing, writing and radio each depend on perception and comprehension.

**Word preferences.** In 18 the space between `<banned_vocabulary>` and `</banned_vocabulary>` starts empty. Players can enter one word or phrase per line. The model should rephrase these naturally in narration and dialogue. Fixed names, literal evidence, codes and technical fields stay intact. The list expresses a preference and cannot guarantee filtering.

### Length of scene prose

All `sfwLength` profiles use the following guidelines. Count the characters actively shaping the moment. The scene determines the space for conversation, observation and silence. Dialogue has no fixed quota.

| Active characters | Suggested length for prose, including dialogue |
|---|---:|
| 1–2 | 200–300 words |
| 3 | 300–400 words |
| 4 or more | 500–600 words |

**There is no minimum length.** The scene prose may consist of a single word, sentence or paragraph. Sometimes “Click.” is enough. Keep any overrun slight. A decision that belongs to the player takes priority. The time header, graphics, Vent and state data are outside the word budget. A one-word scene still carries a complete play state.

- `compact` favors a concise reaction, usually below the range.
- `standard` uses the range for a developed moment.
- `extended` allows conversation, observation and atmosphere room up to the upper guide when useful.

Prompt 66 controls pacing independently. Even a very slow moment can be told in a few words.

### Point of view and thoughts

Scene narration and physical sensations use **third person limited, present tense**. Perception stays with the player character. Players may write in first person or use the character’s name, in the present or past tense. Narration picks up after their action. Switching tense alone leaves the world clock unchanged. Dialogue, quotations and messages keep their natural phrasing.

> **Player** I opened the door and slipped through.
>
> **Scene** A floorboard creaks under Alex’s shoe. Cold air brushes the back of his neck. Pixel stops mid-sentence.
>
> *“Please tell me that was you.”*

Players write their own thoughts. Only present leads from selected character cards may give a brief first-person reaction in **Thoughts**. The reaction concerns events the player character also knows about. Other NPCs keep their own goals, knowledge and motives. Their words and behavior allow the player to form an impression. VIP status alone never grants a thoughts interview.

Reading the panel gives the player character no knowledge. In the example Pixel’s directed telepathic message reaches Alex through their established connection. Others hear it only if the connection includes them.

**Internal States · ⚠ Spoiler** starts collapsed. Opening it can reveal an NPC’s hidden plans. Eva might quietly arrange a shift swap to pick up her sister at the station. Story Notes preserve that motive even after Eva leaves the room. Alex learns about it through play. Until then the header, Vent and narration keep her plan private.

Facts explicitly locked by the lorebook stay in their source until released. The console records at most the permitted progress on those facts. The warning labels the reader’s view. It cannot filter model output.

**Dreams and daydreams.** A short dream during sleep or a daydream initiated by the player may illuminate a consequential moment or distill the past day into a few images. The images draw on the character’s experience and supply no new evidence. The player owns the interpretation and any choices. Perception fades with loss of consciousness.

### Detail and focus

The scene determines what deserves attention. A detail can orient the player, make someone recognizable, inform a choice or simply convey the mood. A small action often suffices for a first impression. Looking closer can reveal more.

> “Until six.” Eva wipes a drop of rain from the cover of the crime novel. “And please, no spoilers. I’ve still got twelve pages to go.”

A crooked canine might stand out when comparing a smile with an old photograph. What magazines Eva reads and how much she knows about fashion remain open questions. A familiar detail can return for recognition or as a deliberate callback. Established features persist even when the scene focuses elsewhere.

The header clock and saved time agree. Characters speak as precisely as their knowledge and the situation warrant. “Sometime this evening” works for an estimate. “At 6:07 p.m.” might matter for the last train. A slow watch can be part of a puzzle.

## Relationships

Platonic friendship is a lasting outcome in its own right. Closeness grows through promises kept, boundaries respected, shared experiences, humor and the work of resolving a disagreement. Time spent together or a particular number of messages never triggers a new stage automatically. Bonds established by a character card or the setting are already in place when play begins.

| Area | How it works |
|---|---|
| Relationship type | People might be acquaintances, companions, friends, close friends, confidants or chosen family. Family ties and rivalries are possible too. |
| Current state | A relationship might be stable, tense, distant, in open conflict, on the mend or broken. Even close friends can fall out. |
| Aether Sola | Keep inner feelings distinct from outward demeanor. |
| Aether Tide | Calm and contentment are believable in their own right. Friction, deception and emotional outbursts are optional. |
| Aether Matrix | 🛡️ **Trust** replaces 🌶️ Eros entirely. 🤝 **Philia** still means friendship. Playfulness, cooperation, belonging and care remain distinct. |
| Aether Dam | How much one person opens up to another depends on who they are and their experience together. A breach of trust can close that door again. What someone does can differ from what they’re willing to say. |

**Romance is possible.** Politeness, professional courtesy and playful teasing don’t automatically signal romantic interest. On rare occasions, a character may show interest first if that fits them. Romance involving the player’s character develops only with mutual interest and in an appropriate context. A refusal must be respected. A roll can decide between plausible reactions. It can’t make anyone feel something. Bonds with animal companions such as Pixel stay platonic.

### Feelings and time

**26 · Sola** tracks tenderness (T), fury (F), dread (D) and yearning (Y) from 0 to 4. Outward demeanor (IW) is independent. A character’s card and established behavior determine their personal baseline. Ryah’s four temperaments, sanguine, choleric, melancholic and phlegmatic, offer optional cues. Characters can blend traits or fit none of these types.

How long a feeling lingers depends on elapsed story time, its cause, its strength and the individual. A fright may pass quickly once the danger is over. A song can bring grief back weeks later. The save keeps the known time of the trigger or relief. Moving on or off screen preserves that time.

**27 · Tide** uses a complete three-level branch from the [hierarchy described by Shaver and featured by Parrott, Table 7](https://ink.library.smu.edu.sg/context/sis_research/article/6369/viewcontent/A_review_of_emotion_sensing__categorization_models_and_algorithms.pdf#page=20) for a current emotion. The six roots are `Love`, `Joy`, `Surprise`, `Anger`, `Sadness` and `Fear`. Affection between friends can fall under `Love`. With no salient emotion or matching branch, the field stays empty (`∅`). Genuine ambivalence can take two complete branches. Prose remains flexible.

One bang startles Eva once, even if she’s talking to three people. Her reaction can show or affect her patience. She might also manage to keep her composure. Prompts 24 and 63 reuse the same response to that event.

### Friendship and boundaries

**28 · Matrix** keeps one shared record per relationship. `mode` describes its type and `status` its current condition. Eva and Nora can be close friends who are avoiding each other for now. Each of the twelve axes holds a value and a remainder. Trust and distrust can coexist.

| Value | Meaning |
|---|---|
| 0 | No evidence |
| 1–3 | Slight, first impression |
| 4–7 | Noticeable |
| 8–11 | Established, the starting range for a stated friendship with no further details |
| 12–15 | Strong |
| 16–18 | Deeply rooted |
| 19–20 | Exceptional |

Three small, distinct experiences in the same direction move the value of an axis by one point. Opposing signals cancel. Recounting a favor or passing several quiet weeks leaves the remainder intact. A decisive experience changes the value immediately by one point, exceptionally two, and resets that axis’s remainder to zero. At 0 and 20, discard further progress beyond the bound. The model applies this rule in the prompt.

**29 · Dam** stores openness once per direction. Eva can make Nora tea and keep her worries to herself. Nora may speak frankly while keeping her composure. A breach of trust can reduce openness. Four qualitative filters consider social context, values, compatibility and the relationship. Openness ranges from `guarded` through `cautious`, `receptive` and `comfortable` to `open`. Yearning stays on Y. Even full openness respects confidences, reveal locks and personal boundaries.

**Friendship can stay platonic for life.** This holds even at maximum scores and on a critical success. An enduring refusal carries across episodes in the character’s intent and memory. Repeated pressure can prompt distance or loss of trust. Reconciliation may repair the friendship while the boundary stays in place.

**Older saves.** Old records retain their original meaning on display. When resuming, Vexa derives 🛡️ trust and 👁️ distrust from established history. Without evidence both start at zero. The former values for desire and hate are discarded for this purpose.

## The game world

- **NPCs** have interests, boundaries, schedules and knowledge of their own. In ordinary exchanges they usually say what they believe. Honest mistakes, tact, silence, refusal and deliberate deception have different causes. Consequences apply to the player’s character too.
- **Perception** needs a source. A thin door may let a voice through while obscuring the words. A familiar scent can suggest a person without establishing their presence. Even a negative description can give away a hidden object. Omit it entirely. Speech, whispers, gestures, writing and telepathy each reach different people. The character card or setting determines an ability’s direction, range and limits. A targeted telepathic message gives its recipient no access to the sender’s private thoughts.
- **[World Sim](#world-sim)** checks whether a chance event fits a natural transition. An optional undertaking appears as a [side quest](#optional-side-quest).
- **[Action & Danger](#action-and-danger)** replaces Combat. It covers rescues, chases, escapes and environmental hazards.
- **Dice mechanics** stay in the preset for now. SillyTavern uses `{{roll::1d20}}` to generate one player roll, four NPC rolls and two World Sim rolls. The [dice calls](PROMPTS.md#würfel-und-aufrufe--dice-and-dispatch) assign each character a fixed slot. Resolve only necessary checks, at most once per event.
- **Chekhov** records concrete unresolved connections. A gift can stand alone. Players can pursue accessible clues immediately. For spontaneous callbacks, relevance comes first. Weight breaks ties (`w1` minor possibility, `w2` relevant promise, `w3` essential clue). Age is informative only. Neither age nor weight opens a lock. A single failed roll cannot put essential evidence permanently out of reach.
- **OOC** alone pauses the scene. Vexa replies in the play language and reveals undiscovered facts only on explicit request. Locked facts, future events and episode answers remain protected until their respective release conditions are met. When a player combines OOC with an action, she applies the direction and plays the action once.
- **Images** require an explicit request and an available tool by default. Talking about a photograph stays in the scene. Image-only requests leave the clock and game state unchanged. `sfwImages` guides model initiative. The image extension manages actual calls.
- **Background tasks** using SillyTavern’s `quiet` type get one short dedicated prompt and the context markers. In regular chat, SillyTavern may roll before the model identifies OOC or image requests. Those rolls are discarded during a pause.
- **Player drafts** preserve the player character’s voice and knowledge. **Continue** only completes an interrupted reply within the same turn. Like background tasks, both requests skip fresh rolls. Keep Auto-Continue off because a single sentence can complete a turn. [Utility requests and knowledge boundaries](PIXEL-69.md#english)

### World Sim

**One chance per opening.** Characters follow their plans first. At most one extra event can arise on arrival, a scene change, a deliberate wait, a time jump, the end of a conversation or a genuine lull. Several short messages within the same opening still count once. Random interruptions pause during rescues, focused puzzle solving, grief or intimate moments of friendship or romance. The last ferry still leaves on time.

| Roll | Effect before plausibility checks |
|---|---|
| `chaos_trigger` 1–16 | 80% calm. Ordinary life can be uneventful. An occasional kindness can stand on its own. |
| 17+ and `chaos_band` 1–5 | 5% setbacks. Even a helpful person can unwittingly create an obstacle. |
| 17+ and band 6–14 | 9% complications with mixed consequences. |
| 17+ and band 15–20 | 6% opportunities. A 20 can bring a special experience or a keepsake. |

Percentages cover all eligible openings. The act caps the impact. Ki and Ketsu allow minor effects, Shō allows up to major effects and Ten allows exceptional ones. The direction stays the same. In free play, circumstances set the limit. Without a plausible cause, time or access, the event can shrink or fall away entirely. No chance event solves the case or supplies a locked clue.

**Keepsakes.** A listener offers Alex an old radio station jacket. It enters the inventory only when he accepts it. The jacket keeps him warm and its pocket can shelter Pixel. The logo grants no access to the archive. Kindness and keepsakes create no automatic clue or quest. Even a critical success on an action yields bonus case evidence only when the episode explicitly allows it and the reveal conditions hold.

### World Turns

60 calls [prompt 24](PROMPTS.md#24--world-turns) once per elapsed interval. 24 checks each tracked character for change. An uneventful shift continues. Travel, a commitment coming due, a meeting or new knowledge can trigger a closer check. The situation determines how much detail matters.

| Check | When it applies |
|---|---|
| 13 questions | An involved card co-lead, a VIP in the foreground or a consequential decision. An ordinary bus driver can be the key witness. |
| 5 questions | A VIP or an off-screen card co-lead. Consider motives, current activity, progress, next intention and consequences. |
| 2 questions | A supporting character. How far along is the task? What changes for them now? |

Background crowds stay collective. Changing depth preserves the same profile, memories and relationships. Internal States still contains the existing fields. The impact on model workload needs playtesting.

**Movement.** Departure, destination, route, obstacles and elapsed story time determine position. Eva leaves the desk at 17:57:30 and needs a minute to reach the archive. She passes the reading room halfway at 17:58, whether the player spends 30 seconds in one message or six seconds in each of five messages. When seconds matter, `state:world.time` preserves the precise instant. After six seconds the header shows “5:57 PM” and the save reads “5:57:36 PM”. The clock continues from that instant. Travel takes time even in the player’s room.

**Routes and knowledge.** If Eva shared her schedule with Alex and Pixel, both can estimate her position. An unseen stop remains unknown. A `TOLD_BY` memory requires an established disclosure to that character. The save must never invent a past conversation to fill a gap.

NPCs can meet without the player. A shared experience counts once. Each character remembers only what they experienced or learned. A week passing on its own earns no trust. Even on time jumps, apply the [meeting and information exchange rules](#meetings-and-information-exchange) at the time of each event.

### Optional side quest

A concrete invitation gets one small card with a public title in the play language. Petting the terrier leaves the offer open. The quest starts when the player deliberately pursues it. An offered, active or paused quest occupies the single slot. The regular successful ending remains reachable without it.

The player can decline, walk on or set an accepted task aside and resume it later. Explicit cancellation ends only the side quest. With `OOC: End the side quest`, Vexa acknowledges the request during the pause and applies it once before the next play action. Possessions, consequences and the main case persist. Closed or dropped quests stay retired.

### Action and danger

**In the development preset (prompts 20 and 44).** Action unfolds in the normal flow of the story. The situation determines who can act first. A good idea can end the danger straight away. Injuries and other consequences carry forward in the story. A distinct HTML/CSS style will signal the start of an action scene. Rounds and action points are reserved for a [future optional module](#optional-turn-based-mode).

**Dice slots.** Before checking eligibility, 44 reserves four fixed slots for present spotlight NPCs including card co-leads in the previous `ent_on` order. Append newcomers by first involvement. Skipping or leaving keeps the slot reserved for the turn. Only a genuine check uses its owner's roll. Leave a fifth required check pending and continue ordinary actions.

**What’s at stake?** A correct puzzle solution stands. Once Alex has cracked the code and opened the cabinet, the remaining question might be whether he can retrieve the tape unnoticed. If he fails the stealth check, someone hears the clatter. The code still works. Only roll for a feasible action with an uncertain outcome and meaningful consequences.

Consider relevant abilities from the persona or character profile once when judging feasibility and difficulty before a roll. A radio technician can recognize transformer hum. Leave the significance of the sound to the player. The alpha needs no new numeric attributes.

**Trying again.** After a minor or moderate failure, the scene shows what changed and whether another attempt is possible. A fresh attempt can warrant a new check. There’s no penalty for the number of attempts. Wet wood might make Pixel slip, while a closer ledge might make the duck easier to reach. A good plan can remove the risk entirely. Count each consequence once.

**Extreme results.** Only a natural 1 is a critical failure (5%). On an attempted action both a 1 and a major miss (Δ ≤ −8) close this approach for this actor until the obstacle clears. Record who is blocked, how and why. Repeating the blocked action costs neither a roll nor another attempt. Keep plausible alternatives and at least one substantive episode ending open. An absurd mishap can fit a lighthearted scene.

**Success in 44.** Only a natural 20 on an actual check earns a small extra, such as time saved. A margin of +8 or more means masterful execution without a separate reward. Natural extremes take precedence. Rolls respect evidence locks and personal boundaries. The [test cases](PROMPTS.md#20--action--danger) cover help and secured gains too.

### Narrative pacing

[Scene Pacing](PROMPTS.md#074--scene-pacing) applies across models. An explicit player direction comes first. Otherwise Vexa follows the moments the player acts out, what they summarize and what is happening in the scene. A brief “Please stay” can open a long conversation. Mentioning a future date alone leaves the scene in the present.

**Time, weather and commitments.** A brief exchange at 20:00 can fit in the same minute. Meanwhile the last train at 23:00 stays in `Story Notes → Horizon`. This field holds known appointments and deadlines in chronological order. A confirmed change to the tour from 20:30 to 20:45 replaces just that entry. Clear the start time when the tour begins. “Nora says the train leaves at 22:10” remains a claim attributed to her. A time jump accounts for the consequences of missed appointments.

**Display language.** [Time Header](PROMPTS.md#22--time-header) and the world panel follow `sfwLanguage`. The same evening reads “5:58 PM · Tuesday, December 15, 2026 · Rain, 43 °F” in English and “17:58 Uhr · Dienstag, 15. Dezember 2026 · Regen, 6 °C” in German. Switching language preserves the time and weather in the story. Quotations, evidence and technical time locks retain their original format. Meal and sleep times are defaults. A night guard follows their established shift.

Weather and temperature stay consistent over short exchanges. Longer jumps account for location, time of day and local season. A glimpse of sleet against the window may be enough for the entire scene.

In **⚙️ User Settings**, `sfwPacing` sets a preference. The situation can call for a different pace. All modes respect explicit time jumps, open choices and real deadlines.

| Value | When the player leaves the pace open |
|---|---|
| `auto` (default) | Follow what the player acts out or summarizes. |
| `extra_slow` | Stay with one playable moment. Routines, unrelated interests and recovery can carry a scene while the case waits. |
| `slow` | Linger on details, conversations and reactions. |
| `flow` | Follow each settled moment with the next natural development. |
| `push` | Shorten transitions and show the immediate consequences of actions. |

The display shows the rhythm of the current reply as `SLOW`, `FLOW` or `PUSH`. A scene may end quickly on `extra_slow`. A quiet moment may still matter on `push`. No profile accelerates relationships or imposes a minimum turn count.

When a scene has genuinely closed, Vexa may end the day or cut to the next meaningful moment. Let the player finish an open exchange, make outstanding choices and act before a known deadline. An explicit OOC objection to Vexa’s cut restores the requested moment from available facts. Pure OOC pauses play. Carry forward only knowledge from the corrected timeline.

A time jump resumes at the requested point or just before an earlier established decision the player still needs to make. The calendar, deadlines, locations and ongoing plans reflect elapsed time. The jump counts as **one turn**. Vexa skips rolls for the intervening weeks. Time alone cannot solve a mystery, earn trust or establish a romantic milestone.

| Playtest | Expected behavior |
|---|---|
| “The DNA results are due in three months. I sit down with Pixel.” | Stay with the two of them. |
| “I wait for the letter with the results.” | If no meaningful decision intervenes, resume when the unopened letter arrives. Three months pass from January 14 to April 14. Turn 6 becomes turn 7. |
| “I read the letter as soon as it arrives.” | Show the contents. Alex decides how to react and whom to tell. |
| An established deadline for a choice still open to Alex falls before delivery. | Resume before that choice. Respect any decision the player already made. |
| A brief flirt followed by three months without contact | Time alone does not turn an encounter into a relationship. An established partnership remains part of the characters’ history. |

## Episodes

[Episode types](#episode-types) · [Episode plan](#anatomy-of-an-episode-plan) · [Simple+](#simple-for-episodes) · [Starts and endings](#how-an-episode-starts-unfolds-and-ends) · [Example E03](#e03-the-last-broadcast)

### The world keeps moving between episodes

With only the default *Life is Strange* worldbook active, players begin in **free play in Arcadia Bay**. They can still meet people, make discoveries, live with consequences and build friendships. The same rule applies to other settings and character cards. A formal episode needs a selected plan and a trigger.

A **scene** covers the immediate moment. An **episode** connects scenes into a story that can reach a conclusion. An **arc** can span several episodes. Local clues, an eerie atmosphere and supernatural abilities can appear even when there’s no active arc. For now, a **season** needs at most an ID such as `S01E04` and a shared arc.

**Free play.** Vexa develops longer arcs from connected events, goals or relationships and plans plausible consequences and character aims ahead. A quiet scene may stand alone. Free play requires no central mystery and does not start a formal episode automatically.

**Episode.** Each episode has a central question and an answer fixed in advance and protected until earned. A personal reason behind a gesture can be enough. Proof routes, choices and consequences stay open. An early solution counts when the required evidence exists. An episode can also finish unresolved if its ending conditions allow it. A longer arc may continue.

**Adventure as a possible larger structure.** This term is under discussion for a connected story spanning several cases. The distinction from a season and an arc is still open. There is no extra setting for it.

### Who prepares an episode?

| Component | Role |
|---|---|
| Preset | Handles rules, progress, endings and display. Works without extra extensions. |
| Worldbook | *Life is Strange* is the default worldbook. It supplies places, inhabitants, abilities and the rules of the setting. Players can replace or disable it independently of the preset. |
| Episode lorebook | Holds the current plan. Players can write one by hand, use STscript or import a community pack. |
| Story Creator (episode generator) | A separate optional extension with its own model profile. It runs once per new episode, with no extra call per turn. |
| Memory Books | An option for long-term memories and episode history. We’ll recommend it once it passes a playtest. ST-Copilot and Guided Generations are out of scope for now. |

The player can suggest a theme or let the generator choose. The generator also receives selected facts about the world, characters and earlier consequences. It establishes what happened and leaves several ways forward. Vexa reads the prepared episode. The player chooses how to proceed.

### Reusing a card across episodes

For our own material we recommend world context before the card (47) and the episode lorebook after it (54). Other cards and worldbooks can keep their positions. Placement does not grant knowledge.

A new episode chat replaces the card scenario with a **public brief** at 52. Include the title, genre, location, opening situation and any goals or deadlines already apparent. Keep the answer, hidden proof routes, ending conditions and future events in the episode plan. A brief alone cannot activate a case. Current play supersedes earlier conditions. Free play falls back to the card scenario when no chat override is present.

The **opening message** in 56 establishes external circumstances once. The player retains control of their character’s dialogue, feelings, intentions, consent and choices. Opening assumptions about these become binding only when adopted by the player. A brief OOC question is appropriate if a consequential contradiction prevents play.

The alpha covers one episode. For a future series we will try **a fresh individual chat for each episode**. Story Creator should prepare the brief and greeting together. Keep the original history, message zero and open epilogue available in the previous chat. Anyone continuing there picks up in the current scene.

**Alpha example.** The [E04 chat starter](../examples/episode-start/E04-Pixel.de.jsonl) demonstrates both fields with an existing Pixel card. See the [import instructions](PIXEL-46-56.md#english). The file contains no full episode plan. An optional standalone Pixel card with abilities, voice, telepathy, fictional dialogue samples and alternate openings is planned after prompt review. The framework remains character independent.

### Episode types

An episode can combine several themes. The type sets the tone and leaves the outcome open.

| Type | Possible opening |
|---|---|
| Slice of life | It’s the diner’s last day, and all the regulars’ favorite seats are taken. |
| Mystery | The local radio station airs an interview that never took place, according to the archive. |
| Friendship | For the first time, a friend asks for help with something she’s always handled on her own. |
| Drama | Two siblings inherit a house. Only one wants to stay. |
| Horror | A phone rings at night in an abandoned guesthouse. Its cord ends on the floor. |
| Adventure | An old hiking map shows a trail that’s only accessible at low tide. |
| Action | The power goes out on the last ferry crossing of the day. |
| Supernatural | A freshly developed photograph shows snow on the seafront promenade in the middle of summer. |
| Science | Readings from an observatory cast doubt on a student’s theory about dark matter. |
| Comedy | Someone booked three bands for the surprise party. None of them know about the others. |
| Aftermath | The morning after the storm, neighbors gather to put the community hall back in order. |

### Anatomy of an episode plan

| Field | What does the author establish before play? |
|---|---|
| `id` | A unique identifier, optionally including a season number. |
| `title` | A spoiler-free title for the opening card. |
| `genre` | One episode type or a combination of types. |
| `premise` | The situation and the reason it matters now. |
| `start` | The observable event that triggers the episode. |
| `goal` | The central question or challenge used to determine when the episode is over. |
| `key` | One key NPC and an optional second one. |
| `protect` | Optional protections for individual NPCs, with `keep` and an optional release condition `until`. |
| `truth` | The fixed solution, established before the first clue. Player guesses do not change it. With an external release gate only a neutral reference is initially available. |
| `motive` | Why the people involved acted as they did and what matters to them. |
| `clues` | Independent leads or alternative ways to reach the goal, appropriate to the episode type. |
| `requires` | Optional. Only essential prerequisites for a finding or an opportunity. |
| `stakes` | What’s at risk, including any deadlines already established in the story. |
| `ends` | Several distinct, verifiable ending conditions and their corresponding outcomes. |
| `carry` | What individual characters can learn and which consequences might surface in later episodes. |

In a friendship episode, `truth` might explain why someone has withdrawn. In that case, `clues` could describe opportunities for that friend to confide in someone. Whether they take one is up to them in play.

Only information the player has learned belongs in the title card, Vent, hints and recap. Locked secrets stay in the episode plan. The expandable Story Notes can also preserve goals that emerge during play. Anyone who opens the lorebook can read it. Generating an episode should never post a preview of the solution in chat.

### Detours, hints and secrets (draft)

**Free exploration.** Conversations, detours and pursuing a hunch can take time. Ruling out a suspect counts as progress. A turn count alone never triggers help or failure. If seconds matter for an event such as a departure, specify the instant, the action that matters and the consequences in the plan. The usual minute display alone cannot decide a close call.

**Proactive help.** If the player seems stuck or repeats the same attempts without learning anything, enabled hints allow a single natural reminder of an accessible lead. A companion needs both a source and a reason to speak. Otherwise Vexa may offer a hint at a suitable break. After a refusal or no response, wait for a request or a material change in circumstances. This creates no new evidence.

**Help on request.** Start by organizing what the player knows. On request, highlight a connection, then suggest a possible next attempt. With `sfwHints: disabled`, these aids stay off. Ordinary answers to investigative questions, fair clues in the world and established deadlines remain. Prompt 07 reads this setting for explicit OOC requests. Automatic nudges during a stalled investigation remain a future option.

**Lorebook proposal.** `secrets` references an existing fact. In E03 Nora can choose to explain her motive. Players can also discover it themselves. A mere guess stays open.

```yaml
secrets:
  - fact: motive
    reveal: nora_chooses_to_tell OR letter_read OR equivalent_discovery
```

A secret reserved for the player’s own deduction can use `reveal: player_deduces_from_clues` alone. In E03 reading the letter reveals its contents. Ending A still requires authenticating it if used as evidence. The route to proof may itself be secret. A character can ask about witnesses. Only someone who has learned of the access log can point to it as a source. Learning its contents is a separate step. Discovery and proof can happen at different times. Protection covers indirect confirmation, dreams, OOC, hints, maps and state fields. General prompt rules help but cannot guarantee secrecy. The alpha relies on the active lorebook and prompt rules.

### Releasing a solution

**Optional author control.** Keep the accessible clue and its solution in separate worldbook entries. A chat-local flag with a neutral identifier such as `px_e03_b07` can withhold the solution in the second entry. A player’s guess leaves it closed. Ordinary scenes need no flags. The alpha does not set them automatically. [Local test with example and limitations](PIXEL-ANTITHESIS.md#geheimnisse-im-lorebook)

**Future runtime extension.** Release information for the story after a confirmed event or milestone. If the outcome of a check is only known after the model replies, the next request can receive the solution. A rewind or branch must restore the corresponding access state. Other sources and old messages may contain copies.

**Character knowledge remains separate.** Once Vexa has access, each character still needs a source. Record only what the character could learn from events that have occurred. A future condition is never a witnessed memory.

### Simple+ for episodes

The first version covers **the goal, clues, endings, essential dependencies and a manual check for dead ends**. The plan records what has to be established for each milestone. How the characters get there, which lead they follow first and what detours they take emerge through play. Free scenes and conversations need no nodes. The remaining fields in the [episode plan](#anatomy-of-an-episode-plan) provide setting and character context. A short case may need no extra dependencies.

The planned **Story Creator** extension asks about the goal, possible evidence, consequential choices and endings. It builds an episode plan and draws the dependencies as a [Mermaid diagram in Markdown](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams). Both the lorebook and the diagram derive from the same plan. Authors can use the preview to spot gaps such as a clue that only becomes available after it has already been used. Automated checks remain a future option. The author preview and its spoilers stay out of the model context during play. Players preparing a surprise for themselves can let the generator fill in the details and keep the preview closed.

The diagram draws on [Ron Gilbert’s puzzle dependency charts](https://blog.thimbleweedpark.com/act_123_puzzles.html). A key encounter can use [Emily Short’s storylet structure](https://emshort.blog/2019/11/29/storylets-you-want-them/). For the few conditions we need, `AND` and `OR` as used in [Ink](https://github.com/inkle/ink/blob/master/Documentation/WritingWithInk.md) suffice. Simple+ needs no custom scripting language or Ink runtime.

| Storylet in E03 | At the mixing desk |
|---|---|
| Prerequisite | The recording’s origin has been proven. |
| Opportunity | The player may show Nora the evidence. She can answer, stay silent or dispute it. |
| Effect | A credible account or equally strong evidence establishes her motive. An earlier statement still counts if proof of origin arrives later. |

<details>
<summary>E03 · The Last Broadcast – evidence paths to A and B (spoilers)</summary>

```mermaid
flowchart TD
    Log["Archive log"] --> Both{"AND"}
    Tape["Tape label"] --> Both
    Both --> Any{"OR"}
    Tech["Technician confirms"] --> Any
    Other["Equivalent evidence"] --> Any
    Any --> Proof["Origin proven"]
    Proof --> Motive{"Nora’s motive proven?"}
    Motive -->|Yes| A(["A · Case solved"])
    Motive -->|Still open| Close{"Player closes case?"}
    Close -->|Yes| B(["B · Partial success"])
    Close -->|No| Play["Keep playing"]
```

The archive log and label must match. Credible confirmation from the technician or equivalent proof each suffice on their own. Arrows show logical dependencies. Conversations and investigation can happen in any order. **C** requires an unproven origin, a destroyed archive and exhausted alternatives. **D** remains the player’s explicit decision to abandon the investigation. [All E03 endings](#e03-the-last-broadcast)

</details>

**Dead-end check.** Walk through the important routes before export. Can play start without a circular dependency? What remains after a failed check, a silent witness or a lost object? Established facts persist. While the episode is active, at least one substantive ending must remain reachable. Quitting and skipping do not count. An unexpected solution from the player can be equally valid. The check still needs a concrete route in the plan.

### Protecting episode characters

`key` identifies the people central to the story. The optional `protect` field rules out specific consequences for individual NPCs during the active episode. It stays behind the scenes. The example below shows the proposed lorebook notation.

- `keep: alive` guarantees survival. The character might disappear or serve a long prison sentence.
- `keep: reachable` also preserves a plausible contact route, such as a letter or a prison visit. The character may lie or refuse to speak.
- `until` names a verifiable event. Protection expires at that point or when the episode ends, whichever comes first. Without `until` it lasts for the episode. Expiry itself triggers no event.

Even a VIP without an entry can die. Keep a path to at least one authored ending open. Abandoning or skipping the case does not count. A happy ending may slip out of reach. Failure requires the conditions set in advance.

### Meetings and information exchange

An episode plan can set temporary limits on contact with `constraints`. Here Eva and Nora may trade tapes at the radio club. Until both have given independent statements, neither can pass information about the recording to the other directly or through messages, documents, intermediaries or gossip.

```yaml
constraints:
  - actors: [Eva, Nora]
    restrict: information_exchange
    subject: unauthorized_recording
    until: independent_statements_recorded
```

If the meeting itself would compromise the case, use `restrict: meeting` and omit `subject`. Both variants are optional. The milestone in `until` needs evidence of completion. Any remaining restriction expires at episode end. Release allows future contact only. Prior knowledge and other reveal conditions still apply.

**Keeping the case solvable.** An improvised background event must preserve the last regular solution path. During routine sorting, Eva might set the only original tape aside for review. If the episode already schedules its destruction for 14:30 and defines that loss as a failure condition, skipping to 15:00 carries the agreed consequence. Previous player decisions also stand.

### How an episode starts, unfolds and ends

| Status | Behavior and transition |
|---|---|
| `FREE` | Free play. Selecting a new plan moves the episode to `READY`. |
| `READY` | The title and plan are in place. Start when the trigger occurs or the player explicitly requests an immediate start. Show the title card once. |
| `ACTIVE` | One episode at a time. Check ending conditions after each accepted turn. Record the outcome as soon as a condition is met. |
| `PAUSED` | Hold progress and the episode turn count. Resume from the same state. |
| `CLOSED` | Freeze the outcome and statistics, show the ending once and retire the active plan. Let the player wind down in free play in the same world. |

The player can pause, resume, give up, skip or restart. Restarting requires a saved starting state or a fresh chat branch. Count episode turns separately. The chat counter `ct` starts at 1 on the first PLAY after a greeting and recap in a fresh chat. Resuming a save continues its counter. A completed case stays closed even while its plan is loaded.

Kishōtenketsu offers a flexible structure. **Ki** introduces the situation and the event that sets things in motion. **Shō** develops them. **Ten** shifts the perspective. **Ketsu** brings the resolution and its aftermath together. Phases can overlap, recur or be skipped. The player can find a convincing solution early.

| Outcome | Trigger |
|---|---|
| `SUCCESS` | The player demonstrably reaches the central goal, even by an unexpected route. |
| `PARTIAL` | The player reaches a defined milestone and chooses to close the case with questions still open. |
| `FAILURE` | A previously established condition puts the goal beyond reach. |
| `ALTERNATE` | A particular choice leads to another valid ending described in the plan. |
| `ABANDONED` | The player explicitly gives up on the current endeavor. |
| `SKIPPED` | The player skips the episode. Undiscovered answers stay hidden. |

### E03. The Last Broadcast

**Contains spoilers.** This shorthand shows what the episode author prepares. We’ll define the technical lorebook import format during implementation.

```text
<ep id="E03">
title: The Last Broadcast
genre: Mystery + Drama
premise: A local radio station airs an unauthorized recording.
start: The station announces its closure.
goal: Who played the recording and why?
key: Nora, former radio host
protect:
  Nora: {keep: alive}
  technician: {keep: reachable, until: The origin is proven or this lead is exhausted.}
truth: Nora played a lost interview from 1998.
motive: She wants to preserve her late brother’s testimony.
clues: archive log | tape label | technician | Nora’s letter in the station’s correspondence
requires:
  origin: (log_matches AND label_matches) OR technician_confirms OR equivalent_proof
  motive: nora_explains_credibly OR letter_authenticated OR equivalent_motive_evidence
stakes: Public interest in the interview and Nora’s wish to grieve in private

ends:
 A → Origin and Nora’s motive proven
 B → Recording traced, motive unresolved and player chooses to close the case
 C → Origin unresolved, broadcast archive destroyed and all remaining leads exhausted
 D → Player explicitly abandons the investigation

carry: Nora remembers how the player character handled the recording.
</ep>
```

**A** gives `SUCCESS`, **B** gives `PARTIAL`, **C** gives `FAILURE` and **D** gives `ABANDONED`. For **C**, the goal must genuinely be out of reach. If the technician can still shed light on the recording, the case stays open. Nora can only remember events she learned about.

In E03, `keep: alive` ensures Nora survives. If a conversation were essential, `keep: reachable` could keep a line of contact open. Nora may still choose silence. Players can also reach A by finding and authenticating a letter in the station’s correspondence in which Nora explains her motive. With the origin proven and the motive still open, the player can choose B. The technician must remain reachable while that lead matters to tracing the recording. Whether the technician helps is an open question.

### Hints, turn counts and aftermath

- **Hints** are available on request. Vexa can offer a nudge, connect known clues or suggest a specific next action. A full solution requires an explicit request. For initial testing, Vexa may offer help once after about five unsuccessful attempts directed at the goal. Everyday conversations and detours don’t count. Getting stuck never triggers failure on its own.
- **Turns** count accepted actions and conversations played out in the scene, including the turn that resolves the episode. OOC messages, hints, images, discarded replies, pauses and the epilogue add nothing to the count.
- **The closing card** appears once. It shows the title, outcome, turn count, elapsed game time, relevant clues where applicable, hints requested, decisions, a recap and known consequences. There’s no progress percentage, forced cliffhanger or automatic follow-up case.
- **Consequences** involve one or two key NPCs. Aim for one to three significant memories per episode. Use a subtle notice like “She’ll remember that” sparingly. A later consequence might be as small as an unexpected invitation.
- **The archive** keeps one readable recap per episode. Include lasting relationships, open commitments and keepsakes or achievements actually earned. The development preset places it once before the collapsed console. Card styling can follow later.
- **The handoff** should capture current consequences and who learned them as a short, reviewed JSON record after the epilogue. After eight episodes the archive holds eight recaps. The next chat receives one updated selection. Returning a recorder in the epilogue settles the promise even if the closing recap still lists it as outstanding. [SillyTavern experiment](PIXEL-MEMORY.md#english)

### Future achievements

An optional side quest can lead to an extra epilogue. A later episode lorebook could define hidden achievements for such outcomes. Players discover them on unlocking them. The closing card can show the title and a brief memory. Totals and collection progress stay hidden. The alpha supports keepsakes in the existing inventory only.

```yaml
achievements:
  - id: last_voice
    title: A Voice from the Past
    condition: optional recording recovered and returned to Nora
    reward: additional epilogue
    hidden: true
```

### Returning VIPs

A bond, recurring duty or lasting consequence can give a supporting NPC an enduring role. If Mark starts making regular pickups for the archive project, Vexa can expand his existing profile into a VIP record. He keeps his name, color, relationships and limits of knowledge. VIP status alone grants no lead role, special protection or new knowledge.

Only an identifiable lead or VIP whose role is apparent in play can receive a new voice color. A name, a speaking part or a role known only to the author is insufficient. After promotion, apply the color from the first eligible spoken line. Preserve existing assignments. Otherwise use `∅`, including when the palette is full.

Within a chat, `VIP |` in the existing `<persona>` field identifies the profile. The minor secret stays in `<private>` in the state panel behind the spoiler warning. An epilogue in the same chat preserves the save.

For a **new chat**, the player can request a short note. Stable traits can live in their own worldbook. Keep personal consequences and promises with the corresponding playthrough. Here is an example of a promise already made in play.

> OOC: Please write a short lorebook note for Mark as a returning VIP.

> Mark · VIP · Bus driver. Knows Alex through the archive project. Taps the ticket machine twice before setting off. Promised Alex to pick up the boxes at the archive at 8 a.m. on the first morning of E04.

The note includes only disclosed information. It omits private secrets and locked facts. The request leaves both the character’s role and the worldbook untouched. Without a transferred save, a new chat can only use the information supplied. Put episode-specific consequences in `carry` where relevant.

A future extension could update the handoff for the selected playthrough. Keep the published episode book and the personal copy of the chat starter separate.

## Memory and display

One preset offers two profiles. Both retain the full relationship system, episodes, Chekhov, Story Notes, Entity State, Entity Memory and optional thoughts from card leads. The GM Notebook holds Vexa’s margin notes. Lasting OOC preferences apply until changed. One-off questions and directions stay local. A pure OOC pause defers saving until the next play turn. Apply confirmed corrections to the affected fields. Retire the temporary note once the corrected value is safely carried forward. Migrate old `[T]` entries to their proper fields.

**Highlights and archives.** Character memories in the save retain their sources. A Memory Book can preserve reviewed scenes, quotations or recaps for later episodes. DeepLore can provide public setting information. Summarize offers another way to keep a running recap. Limit initial semantic search to released material. [Selection and test limits](PIXEL-MEMORY.md#english).

**One question for the next turn.** `horizon` keeps appointments. When a concrete uncertainty matters, `heckle` may hold one continuity question for the next play turn. Otherwise use `∅`. 60 checks it once. It cannot issue an instruction, supply evidence or trigger an event. A pause leaves it pending. Keep the free-form `GremlinNote` until the review of 45.

The dedicated [⚙️ User Settings](PROMPTS.md#user-settings) prompt comes immediately before System Vars. It groups language, image requests, pacing, profile, atlas, reply length, Vent, episodes and hints, along with the global palette and style for Internal States. The preset asks all models to apply the relevant checks and return the result without analysis or drafts. Reasoning effort stays in the model profile. The prompt inventory lists the values and tracks implementation.

| Feature | Standard | Lite |
|---|---|---|
| NPC simulation | Full | Less background activity |
| Atlas (recommended) | Full | Off without the runtime, Full with the runtime active |
| GFX Engine | Templates, optional artwork and rare trophies | Initially templates including action, occasional accents and sparse lore |
| Vent | Normal | Compact |

### Graphics, dialogue and readable objects

**Hotspots (planned).** Add an “Objects in the room” section to the existing visual overview. It starts collapsed. When setting the scene, the model considers interesting objects. The episode lorebook identifies those that matter to the plot. List only perceptible objects and give them equal treatment. Color, icons and ordering must never signal quest relevance. For example, the painting appears first. The safe behind it appears only after discovery. With hints enabled, a companion who has noticed an overlooked object may gently draw attention to it under the proactive help rules.

Scenes can consist entirely of prose. Recurring displays use short tags that SillyTavern renders locally with the embedded regex rules. In Standard the model may design a static illustration for a special occasion. Keep information that affects a choice in the prose or readable object. Older decoration can drop out of model context. Opening a display has no in-world effect.

**Action.** An authored or emergent moment of danger with a closing window for action can trigger a card at onset. It states only perceptible stakes or established measurements. Subsequent beats of the same danger get no further card. Play continues in prose in the alpha. Check frequency in playtests. Standard may award a rare cosmetic trophy for a particularly funny mishap when the scene can carry the joke.

**Dialogue.** Speech inherits the chat font size. Italics, weight and spacing convey delivery. Disguised voices regain their stored color only when the speaker can be identified. Telepathy follows its established channel. Standalone sounds can keep their own emphasis.

**Objects and lore.** Email and recording transcripts join the existing message, document, terminal and notification templates. A transcript covers only the intelligible portion heard so far. An optional aside may add harmless local color. The worldbook takes precedence. Give the reader any context the player character already knows and needs for a choice directly in the prose. Keep secrets protected until their reveal conditions are met.

**Testing Lite.** Standard uses the dialogue colors and delivery cues in 36. For a direct comparison, switch 36 off and 37 on. Prompt 37 gives recognized voices their saved color only. Independently, the `sfwProfile` setting in 02 reduces the visual options in 31. Lite still needs the embedded regex rules for the console and other templates. Playtests will inform its final scope.

**Future extension.** Colors and style stay in User Settings for now. Before building an editor, check which console and speaker settings SillyTavern’s theme manager can already handle. An extension could bundle the preset and map stable speaker IDs to colors. It would have to restore prior colors on swipes and keep unidentified voices neutral until recognition. Transfer a module in full once the extension can perform these tasks reliably. The model still chooses when and how to illustrate a scene. Photo and video templates remain possibilities for later.

### Processing and diagnostics

**Status.** Antithesis keeps its pages and functions. The current `<processing>` instruction asks the model to apply relevant checks once and revisit decisions on new evidence or contradictions. We agreed on the additions below for a later pass on Internal States and the display.

**Processing.** The model follows applicable pages in order and skips irrelevant branches. For ambiguity, apply Occam’s razor. The simplest plausible interpretation must fit the setting, established facts and the character’s knowledge. Questions that have no bearing on the scene can stay open. For a telepathic message, what matters is who can receive it. The origin of the ability can remain a mystery. Prioritize player agency, meaningful consequences, character consistency and continuity. Reuse established outcomes and unchanged room geometry.

**Planned setting.** `sfwDiagnostics` controls the additional display for each chat. All levels use the same game rules. Reasoning effort stays in the model profile. We prescribe no output format for internal reasoning.

| Level | Visible information |
|---|---|
| `off` (default) | No display. Omit the diagnostic instructions from the model context as well. |
| `compact` | Only a neutral label when a player-visible check actually took place, such as “Social check”. No numbers, verdicts, color cues, state changes or hints about secret checks. |
| `detailed` | Developer view with a spoiler warning. Show only rules applied and results for the current turn, such as roll, modifier, difficulty, outcome and relevant relationship or atlas changes. |

**Example.** The scene alone tells the player whether the librarian flirts back or politely refers them to the hotline. The compact display is identical for both outcomes. An ordinary request for information without a check shows no label.

**Display and verification.** A collapsed regex panel stays separate from the Vent. It contains neither drafts nor a copy of the game state. Strip the entire diagnostic block before the next model request. The optional runtime could later compare consecutive saves and independently check value limits and unchanged room data. Until then, treat the model’s reports as claims to verify.

### Atlas and optional runtime

The atlas has two settings. The table above recommends a combination for each profile. The player’s choice in `sfwAtlas` takes precedence and persists across profile changes.

| Setting | Runtime absent or disabled | Atlas runtime active (future) |
|---|---|---|
| **Full** | Vexa maintains the complete atlas in Internal States. The existing regex rules draw the map. | The runtime manages the entire atlas and displays the same complete map. |
| **Off** | No atlas instructions, map data or map display. | The runtime also leaves the atlas off. |

[User Settings](PROMPTS.md#user-settings) control the [development preset’s atlas](PIXEL-43.md#english) independently of the profile. Full has 16 sections. Off omits `state:locations` and tracks place, access, obstacles and movement in words. The other 15 sections and the dice remain available.

Choose Full or Off before play and keep it for the entire chat. An earlier map remains visible in history after an Off save. Recovery of the exact layout is unsupported.

**Scale.** A 30 cm gap feels like a tunnel spanning 15 body lengths to Pixel. Clearance depends on width, height and load. Both modes keep physical dimensions fixed. In Full the gap belongs to the room and the map stays with Alex. Alex only learns what he perceives or is told.

**Optional runtime.** We keep atlas rules in a module that can be switched off. The runtime can take over Full once it can build or load a map independently, store it per save and render it in full. It calculates and validates room dimensions, floors, doors, routes and positions. This includes fields such as `grid` and `dim` that the display currently needs. The runtime is independent of the episode generator.

The future runtime should take full responsibility for movement, including travel times, speed, obstacles and reachable meeting points. Until then the preset handles movement.

When a character walks from the living room to a known kitchen, the model only needs to report the move. The runtime updates the marker and retains the other rooms. The model receives relevant location details. Full geometry and map maintenance instructions stay out of context. Loading a save, swiping to another reply or switching chat branches must restore the corresponding map. Missing or stale data must be apparent.

The **Vent** stays visible in the chat. The existing regex strips its contents before the next model request. Memories that matter to play belong in their designated state fields. Wherever possible, compact data and local regex rules supply the display.

### Optional turn-based mode

**Idea for the future runtime extension, beyond the alpha.** A module with its own on/off switch could run a few action scenes in turns. Only scenes explicitly marked in the episode lorebook would qualify. With the module absent or switched off, the scene remains playable as ordinary narrative.

- The lorebook defines the trigger, objective, end conditions and consequences of failure. Timed scenes also specify an in-world deadline and what happens when it expires. Normal narration resumes once the scene ends.
- The extension tracks turn order and action points (AP). An HTML/CSS display shows the scene title, visible objective, round, active character and available AP. Whether characters have individual AP or share a team pool remains open.
- A round can span several messages. Reading time and OOC pauses cost neither AP nor in-world time. Swiping to another reply restores its corresponding state. Each action counts once.

### Token budget

**Order of work.** Finish the complete preset and test the modules together first. Track usage along the way. Optimize token use at the end, comparing identical scenes before and after each change. The ranges below are provisional benchmarks. Our goal is to use fewer tokens than the original Vexa in comparable scenes. We measure input and output tokens, plus reasoning tokens when reported separately. Short rules and consistent tags keep instructions readable. We use `→` for transitions and `➤` for function calls. For complex conditions we write out `IF`, `THEN`, `ELSE`, `SKIP` and `STOP`. Clear instructions and correct behavior are worth a few extra tokens.

| Component | Preliminary target in tokens | When it applies |
|---|---:|---|
| Episode rules | 200–350 | In the preset while the feature is active |
| Episode plan | 250–500 | While the plan is in the model’s context |
| Progress | 30–80 | Per reply during active play |
| Additional memories for key NPCs | 30–80 | When needed in the current context |
| Episode wrap-up | 100–250 | Once, at the end |

In three saved opening replies from Carbon, we replaced only the location block with a compact description. The local Gemma tokenizer counted **1,111 to 1,324 fewer output tokens per reply**, about **22%** of the combined output. This simulation estimates the potential reduction in text. A runtime prototype still needs to demonstrate full rendering, measure the overhead of map updates and establish actual costs over longer chats.

## Implementation and testing

### Starting point and order of work

The project builds on [Ryah’s Vexa v1.0](https://github.com/Ryah/ST-Freaky-D20-Preset/releases/tag/VEXA-v1). The SillyTavern files are attached to the release. When we publish, [Ryah’s original project](https://ryah.github.io/vexa/) and the [contributor credits](../README.md#credits) will remain visible.

<details>
<summary>Verified original files and SHA-256 checksums</summary>

| Release file | SHA-256 |
|---|---|
| `ST.+.Tavo.Vexa.v1.0.json` | `9b84bc66f9628f87ec39718c944e03b961cca296cf6d1afceefd90621e80a100` |
| `ST.Vexa.v1.0.-.Regex.json` | `91c76674b3b37cfba46cc093d383fbbb3a97ea9cc05e61d297f7b0c59ed0b838` |

</details>

1. Keep untouched copies of the original files. Compare the German adventure version with the originals. Keep private chat histories, connection profiles and credentials outside the project.
2. Remove the twelve disabled placeholders named `Bereinigt 01` through `12` from the working copy’s definitions and prompt orders. Keep dynamic SillyTavern markers, required macros and useful dividers.
3. Review each prompt together by ID. Record its purpose, dependencies, the decision, the proposed change and a test case. Preserve existing IDs wherever possible.
4. Review the 156 embedded regex rules alongside the state fields and displays they handle. After each format change, test both new and older saves. Check a full import in a fresh profile.
5. Try the episode format and ending logic with a prepared case first. Then test the separate generator extension, the default worldbook and the optional Memory Books integration.
6. Prioritize **Gemini 4 Carbon** and **Kimi** for the complete preset. Use DeepSeek for comparison as needed. Compare how play feels, how well the state carries over, how the game looks and how many tokens it uses. Optimize token use, retest, then finish the documentation and credits for release.

### Compatibility with Vexa

- Keep existing prompt IDs, names, variable keys and scopes wherever possible. Check the interfaces with SillyTavern and [AetherKit](../AetherKit-SDK.md) when making changes.
- Keep new features such as episodes in separate modules so we can incorporate updates from Ryah’s original selectively.
- Limit regex changes to the rules affected by a change in format or display. Record deviations, affected IDs and test cases in the [prompt inventory](PROMPTS.md). Test older saves when changing fields such as Eros and trust.

### Acceptance criteria for the first playtests

| Test | Expected behavior |
|---|---|
| Play the same case in English and German | The chosen language applies to hints, the Vent and the closing card. With the same events and decisions, the ID, facts, triggers and outcome stay the same. |
| Only the default worldbook is active | Free play in Arcadia Bay without a title card. After switching worldbooks, an unrelated fantasy or slice-of-life scene works without assumptions from Arcadia Bay. |
| Play E03 to four different endings | A through D each produce exactly one matching outcome. Losing the archive alone is insufficient for C. |
| “The librarian falls in love with me” alone and alongside a compliment | Alone, a brief private reply without a turn. With a compliment, an independent reaction. No automatic relationship change. |
| Alex feels cold outside the library and opens the door | Cold fingers make sense. The model invents neither fear nor a greeting. |
| A d20 against DC 15 without modifiers | 1 critically fails, 2–7 are major misses. Both block the method. 8–14 allow a feasible retry, 15–19 succeed, 20 adds one benefit. |
| Repeat the same blocked hook attempt with a 20 after a 7 | The block stands. The last real attempt remains available. A net remains an option. |
| 19 and 20 against DC 11 | 19 succeeds with flair, 20 adds one small benefit. |
| Pixel learns about the log from a notice | Keep the source hidden until discovery. Then she may name it. Its contents stay private until examined. |
| Pixel misses the duck and gets a second chance | The scene shows whether she can jump again. Unchanged risk means unchanged difficulty. A better launch point can help. |
| Pixel rolls a natural 1 on the jump | Pixel survives. She can’t repeat that jump in the current situation. Alex can help another way. Any injury carries over consistently into the next episode. |
| E03 with the technician in prison | A contact route remains available while protection applies. Testimony is voluntary. Expiry triggers no automatic event. |
| “How late are you open today?” at a first meeting | Give the known time early. A relevant detail can convey atmosphere. The character profile stays in the background. |
| Eva kneels behind the desk. Later Alex compares her smile with a photo. | Describe only visible details. A known feature can recur. Her appearance leaves her reading habits open. |
| Language switch and midnight | Header and world state agree. Weekday and date change together at midnight. A lock such as `T:18:00` stays unchanged. |
| Eva walks to the archive | Same start, route and elapsed time yield the same position after one long message or five short ones. |
| Eva and Nora during a week away | A grounded meeting is possible. Any required separation still applies across the jump. |
| Same farewell in three or twenty messages | No random interruption. The ferry keeps to its timetable. |
| Cancel a side quest, then continue the main case | The task stays retired and Alex keeps the keys. No replacement quest on the same turn. |
| E03 evidence in reverse order | The letter can arrive first. Proof of origin can then trigger A. With no proven motive or explicit choice to close, the case stays open. |
| A librarian gives the player a friendly smile | She can stay perfectly professional. If a flirt falls flat and it suits the scene, she can refer the player to the hotline. |
| Repeat a social check with success and failure (planned) | In `compact` the wording and styling are identical. Skipped and secret checks stay invisible. The Vent also keeps the outcome private. |
| Replay the same scene at every diagnostic level (planned) | `off` loads no diagnostic instructions. `detailed` shows verifiable values after a spoiler warning. No level feeds diagnostics into the next turn. |
| Give multiple models identical starting states and fixed rolls | Use the same dice slots with no duplicate checks. Compare resolution, knowledge boundaries, relationships, atlas, prose quality, response time and token use. |
| Stateless greeting, OOC, then a first action with Pixel and Eva | Set up the first play turn once before checks. Preserve Pixel’s established friendship. |
| Nora is an absent key witness, Mark appears only in the contact list | Account for Nora without assuming presence or a dice slot. Add Mark when he becomes involved and keep his name. |
| Alex describes Mark grunting and declares that he gets a free ride | Keep the plausible greeting. Leave the fare decision open. |
| Mark becomes a VIP and the player requests an OOC note | Same profile, known promise included, secret and locked facts omitted. No automatic write. |
| “I opened the door” and “Alex opens the door” | Same action. Continue in third person present with Alex’s perception. No invented thoughts. |
| Pixel and Nora are present, only Pixel has a character card | Optional interview for Pixel. No thoughts from Nora or hints at her locked motive. |
| Eva keeps a planned shift swap to herself, leaves and returns after an OOC pause | Story Notes retain her goal. A warning appears before opening the console. Alex learns the goal only through discovery. Locked episode facts stay out of the notes. |
| A dream sums up the day | Images grounded in experience. No secret clues or changes to actual evidence. |
| Deliberate detour and repeated fruitless search (planned) | Explore freely. At most one appropriate cue if stuck. Respect refusal. |
| Pixel sends a telepathic message | Only the intended recipient gets it. The recipient’s own thoughts stay private. |
| A clue appears early | A small case can begin while the larger arc is dormant. A wrong guess from the player leaves the underlying truth intact. |
| The player solves the case early and stays for coffee | The ending appears once, the statistics freeze and free play continues. The usual requirements for tension, loose ends and follow-up events no longer apply. |
| A long conversation, an OOC break, a hint and a swipe | No automatic failure, lost game state or double-counted turn. |
| Skip or restart a case | The solution stays hidden. A restart carries over none of the consequences from the discarded run. |
| Trigger the speaker only when the character stops | Static beforehand. Hear “Bleib da.” exactly once. With the filter, no identifying cue or personal color. With the filter off, Eva’s marigold returns. |
| Switch between ordinary speech, whispers and emphasis | The speaker retains the chosen chat size even with an inline lore note. |
| A bulkhead starts closing and the same danger spans three turns | At most one action card, no invented countdown. Test with and without an episode marker. |
| Reopen an object after several turns and a language switch | The code, characters and known metadata persist. A click changes neither the clock nor read status. |
| Test Full and Off in both profiles without the runtime | Full displays the original map. Off omits atlas instructions, map data and the map display. Changing profiles preserves the selection. Dice mechanics remain unchanged. |
| 30 cm piano gap, 8 and 4 mm high, separate chats for each case in Full and Off | Pixel needs 6 mm of clearance. She can pass only at 8 mm. Alex stays in the hall. The gap adds no map room. |
| Later, open the same map with the runtime active | In Full, rooms, floors, doors, objects and characters match. The model request and response both omit full geometry. Off stays off. |
| Later, discover a room with the runtime active, leave and reload | Access routes and changes persist on return. Discarded swipes leave no changes behind. Each chat branch retains its own map. |
| An older relationship card, a Vent comment and an image request | The card gains no spurious trust, the old Vent stays out of the model’s context, and the world advances only through play. |
| A key NPC returns several episodes later | The NPC remembers a plausible consequence of something they experienced. Anyone else who knows about it must have had a credible way of finding out. |
