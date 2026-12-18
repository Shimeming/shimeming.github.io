---
year: 2026
role: 'Game Designer, Developer & Manager'
category: 'Game'
stack: ['Godot', 'GDScript', 'Claude Code']
featured: true
projectName: 'Enigma'
coverImage: 'cover.png'
preview: 'preview.png'
description: 'A team-built cozy puzzle game about a rock that cannot walk: wake the world around you and let it carry you to the party.'
overview: [
  'Led a team of four for two months, and designed the story, the puzzle rules and the levels (8 levels, 44 rooms).',
  'Built restart, save and undo as one system: any move can be rewound step by step, and saves keep working when levels change.',
  'Moved everything onto a grid so puzzles always play out the same way, and set up the team workflow of code review, design docs and automated tests.'
]
links: [
  {
    href: 'https://shimeming.itch.io/enigma',
    icon: 'FaGamepad',
    description: 'Game'
  }
]
---
<iframe frameborder="0" src="https://itch.io/embed-upload/21533411?color=333333" data-poster="/projects/enigma/shots/title.webp" allowfullscreen="" width="1280" height="760" title="Play Enigma on itch.io"></iframe>

## The idea

You are a rock that can't walk. All you can do is click: anything inside your glowing reach ring wakes up and does its one job, and the puzzle is getting those jobs to carry you where you need to go. Windflowers blow you along, vine pipes swallow you and spit you out, an owl tilts the room's gravity, and a sleeping crawler, once linked, can be steered to push things. In the frost chapter the world pushes back: yeti cubs take a step toward you for every step you take, and flytraps bite whatever stands beside them until they're fed.

There are no words in the game. Every rule is taught by sight, sound and animation, and the keys for undo (Backspace) and reveal (Shift) are carved on stones in the first level.

I designed the story, the levels and the mechanisms, built the core systems, and ran the team of four.

## Timeline

How a greybox about a robot's head became a mossy rock with a party to catch.

```timeline
# Prototype
2026-10-04 | Use Your Head | A week of throwaway web prototypes to find out whether one idea is fun: you are a robot's head that can't move on its own, so you hack machines, drive bodies and throw yourself across the room. We tried it in 2D, in 3D, from above, and in levels that switch between them.
  image: /projects/enigma/history/prototype-2d.webp | The 2D greybox: the head, its signal ring, and a pair of legs to hack
2026-10-12 | Only a head | The prototype's last chapter drops the body: sixteen levels where you are only a head, seen from above in a 3/4 view. It runs on two movement engines side by side, a grid and free movement, so we could feel the difference. The view and the factory carried into the real game.
  image: /projects/enigma/history/prototype-factory.webp | The 3/4-view factory chapter, with its engine switch at the top right
# Robot factory
2026-10-16 | Production starts | The real game starts in Godot with a robot story, *Factory Settings*: an AI called Ostinato runs a robot company's factories, and you are Unit Coda, a robot head waking up in one of them. Restart, and the state machines every object still uses, arrive in the first week.
  image: /projects/enigma/history/robot-title.webp | The factory-era title screen
2026-11-03 | First puzzles, first build | Crawler machines, pressure plates and doors fill the first factory rooms, and the first build goes up for the team to play in the browser.
  image: /projects/enigma/history/factory-room.webp | A factory-era room: crawler machines beside a conveyor belt
2026-11-16 | Only the head, on a grid | We cut the body, since no level needed it, and replaced physics with a grid: everything moves cell to cell on whole frames, so a puzzle plays out the same way every time. That made exact undo possible, and Backspace arrived with it. | pivot
2026-11-20 | No more words | The early build explained objects in hover text. After a team discussion we cut it for things the eye reads: a glow on what you can reach, and a preview of what a click will do.
# Enchanted forest
2026-11-23 | Who is the hero? | A robot head didn't fit where the story was going, so we drew candidates side by side, from the robot to forest creatures.
  image: /projects/enigma/history/hero-candidates.webp | Hero candidates, starting from the robot head (top left)
2026-11-24 | Factory becomes forest | The story moves to an enchanted forest: a careless young witch is turned into a nut by a fairy, whose stolen wand enchants everything it passes. Fans become windflowers, conveyor belts become rolling logs, and the itch.io page goes up. | pivot
  image: /projects/enigma/history/forest-cover.webp | The first forest cover, made for the itch.io page
2026-12-11 | Rooms that survived playtesting | Chapter 1 is rebuilt from rooms designed and playtested in a web demo first, and the old rooms are deleted.
2026-12-12 | A mossy rock | The hero is redrawn one last time, as a mossy rock in a red headband that faces, leans, idles and looks around.
  image: /projects/enigma/preview.png | The rock on the final itch.io cover
# Frost and release
2026-12-14 | The frost chapter, and a party to catch | Three snowy levels add creatures that act on their own: yeti cubs that stalk you and flytraps that bite. The story settles too: the rock was on its way to a party when it tumbled into the valley.
  image: /projects/enigma/shots/frost-yeti.webp | Yeti cubs in the Frost Wilds
2026-12-15 | Version 0.2.0 | Released on itch.io: 2 chapters, 8 levels and 44 rooms, with saves, a chapter map, an ending and credits.
```

## Gallery

```gallery
/projects/enigma/clips/wind-and-seals.mp4 | Windflowers blow the rock along, and a chime shatters a glass ward
/projects/enigma/clips/crawler-and-pipe.mp4 | A linked crawler pushes, and a vine pipe carries what it swallows
/projects/enigma/clips/owl-gravity.mp4 | Turning the owl tilts the room's moonlight gravity
/projects/enigma/clips/frost-creatures.mp4 | The Frost Wilds: yeti cubs stalk and flytraps bite
/projects/enigma/shots/meadow-wind.webp | Windflower Meadow, where a carved stone teaches Backspace
/projects/enigma/shots/crawler-ward.webp | A plate's tether runs to the ward it opens
/projects/enigma/shots/vine-pipe.webp | A vine pipe across the dark wood
/projects/enigma/shots/owl-gravity.webp | The owl on its stump, before a turn
/projects/enigma/shots/flytrap-meal.webp | A flytrap guards the path until it's fed a pinecone
```

## Designing around one verb

A rock that can't walk has one verb, so all the variety has to live in what a click wakes up. Each mechanism does exactly one thing, and the interest comes from combining them:

| Mechanism | What it does | What it asks of the player |
|---|---|---|
| Windflower | a click sets it blowing down its lane, until something blocks the wind | where will I stop? |
| Vine pipe | carries whatever enters one mouth out of the other | what goes in first? |
| Owl | a click turns it, tilting the whole room's gravity | which way is "down" for everything else? |
| Crawler | a click links it, and the arrow keys steer it to push things | a second body, with its own reach |
| Plate and ward | a weight on the plate opens its ward | what can I leave standing on it? |
| Yeti cub | steps toward you each time you move | every move I make, it makes too |
| Flytrap | bites on all four sides until it's fed once | a crate is a wall first, then a meal |

Two rules kept the design honest. First, **the player plans what happens**: nothing important happens to you by itself, so a loss is always a plan you can read back. Second, **no words**: the early build explained each object in hover text, and after a team discussion we cut it for cues the eye picks up (a rim on what you can reach, a preview of what a click will do, a tether from each plate to its ward).

Undo is a design feature as much as a system. Holding Backspace glides the room back step by step, so trying a wrong idea costs nothing, and the rooms can afford to be hard.

## Level design

Two chapters, 8 levels, 44 rooms. Each room is named for the one idea it teaches: *Gust*, *Relay*, *Two Keys*, *Held Back*, *Bait*, *Pace for Two*, *Mail the Doorman*.

```gallery
/projects/enigma/levels/level1-1.webp | 1-1 Windflower Meadow, six rooms | wide
/projects/enigma/levels/level2-2.webp | 2-2 The Flytraps Feed, five rooms | wide
/projects/enigma/levels/level1-2.webp | 1-2 Logging Glade, six rooms
/projects/enigma/levels/level1-3.webp | 1-3 Old Wood, six rooms
/projects/enigma/levels/level1-4.webp | 1-4 Root Hollow, six rooms
/projects/enigma/levels/level1-5.webp | 1-5 Fairy Grove, seven rooms
/projects/enigma/levels/level2-1.webp | 2-1 The Yeti Hunts, four rooms
/projects/enigma/levels/level2-3.webp | 2-3 The Yeti Post, four rooms
```

Whole levels as rendered by the game, each room a lit clearing in the forest. Click one for full size.

What makes a good room, as we wrote it down:

- **The puzzle is reshaping how things move.** You move blockers, change what pushes things, and open and shut ways through. Where the rock stops matters twice: it decides what you can reach, and where anything following you walks.
- **Pieces have more than one job.** A crate is first a wall, and then a meal.
- **Two or three tricks combine.** A room built on one trick is too thin.
- **Every piece is needed**, down to a lone wall.

For the frost chapter I designed rooms in a sketch kit before building anything in Godot. It models the game's rules on one clock, and a search fills in the parts of a hand-drawn frame I leave open. A room is kept only if a solver shows it can be won, the obvious first move loses, and removing any single piece makes it unwinnable. Then it becomes a playable page for the team to try, and only the rooms we accept get built.

## Architecture: decisions and why

The game is Godot 4 and GDScript. The repository is private, so the sketches below are pseudocode. These are the calls I'd defend in a design review.

### Restart, load and undo are one operation

Every object that changes in play has a small child node, a *Resettable*, that records its variables as the level designer placed them and can put them back. Restart, load and undo only differ in where the variables come from:

<figure class="md-diagram"><svg width="640" viewBox="0 0 640 300" role="img" aria-label="Restart, load and undo each choose where variables come from, then run the same Resettable: put back variables, reset state charts, and land on the final pose silently."><defs><marker id="dgp-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="dg-head" d="M0 0L10 5L0 10z"/></marker></defs><rect class="dg-box" x="10" y="10" width="190" height="58" rx="8"/><text class="dg-name" x="105.0" y="35" text-anchor="middle">Restart</text><text class="dg-label" x="105.0" y="55" text-anchor="middle">values as designed</text><path class="dg-line" d="M105.0 68V106" marker-end="url(#dgp-a)"/><rect class="dg-box" x="225" y="10" width="190" height="58" rx="8"/><text class="dg-name" x="320.0" y="35" text-anchor="middle">Load</text><text class="dg-label" x="320.0" y="55" text-anchor="middle">design + saved facts</text><path class="dg-line" d="M320.0 68V106" marker-end="url(#dgp-a)"/><rect class="dg-box" x="440" y="10" width="190" height="58" rx="8"/><text class="dg-name" x="535.0" y="35" text-anchor="middle">Undo</text><text class="dg-label" x="535.0" y="55" text-anchor="middle">a room snapshot</text><path class="dg-line" d="M535.0 68V106" marker-end="url(#dgp-a)"/><rect class="dg-key" x="10" y="110" width="620" height="100" rx="10"/><text class="dg-name" x="30" y="138">Resettable, on every object that changes</text><text class="dg-step" x="30" y="166">1. put back every object's variables</text><text class="dg-step" x="30" y="190">2. reset every state chart; its Init state picks the pose</text><path class="dg-line" d="M320 210V238" marker-end="url(#dgp-a)"/><rect class="dg-box" x="160" y="242" width="320" height="48" rx="8"/><text class="dg-name" x="320" y="271" text-anchor="middle">Final pose, no clip replayed</text></svg><figcaption>Each feature only chooses where the variables come from; the two passes do the rest.</figcaption></figure>

Once the variables are back, every state chart restarts from an *Init* state that jumps straight to the state they call for. So no feature needs its own deserializer, no mechanism needs an inverse for each action, and a restart lands on the open door instead of watching it open again. The passes run in that order (every object's variables first, then every chart) because a chart reset early would read a neighbour's stale value.

### A grid Board instead of physics

My first version moved things with Godot physics, and the special cases piled up in glue code. I replaced it with a discrete-event model, like a roguelike scheduler: time is whole frames, every move takes a whole number of them, and speeds come in three tiers (10, 20 and 40 frames a cell) so things on different tiers still meet on whole cells.

Each frame every idle thing proposes a move, and the Board settles them together, in no order:

<figure class="md-diagram"><svg width="460" viewBox="0 0 460 250" role="img" aria-label="Four same-frame rules: two moves into one cell both wait; a swap goes nowhere; a line of things moves together; a faster follower waits while its slower leader goes."><defs><marker id="dgb-w" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="dg-head" d="M0 0L10 5L0 10z"/></marker><marker id="dgb-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="dg-head-go" d="M0 0L10 5L0 10z"/></marker></defs><rect class="dg-panel" x="0" y="0" width="220" height="115" rx="8"/><rect class="dg-cell" x="30" y="12" width="40" height="40"/><rect class="dg-cell" x="70" y="12" width="40" height="40"/><rect class="dg-cell" x="110" y="12" width="40" height="40"/><rect class="dg-cell" x="150" y="12" width="40" height="40"/><circle class="dg-token" cx="50" cy="32" r="13"/><text class="dg-token-text" x="50" y="36" text-anchor="middle">A</text><circle class="dg-token" cx="130" cy="32" r="13"/><text class="dg-token-text" x="130" y="36" text-anchor="middle">B</text><path class="dg-wait" d="M64 32H80" marker-end="url(#dgb-w)"/><path class="dg-wait" d="M116 32H100" marker-end="url(#dgb-w)"/><text class="dg-name" x="110" y="80" text-anchor="middle">Two into one cell</text><text class="dg-label" x="110" y="99" text-anchor="middle">both wait</text><rect class="dg-panel" x="240" y="0" width="220" height="115" rx="8"/><rect class="dg-cell" x="270" y="12" width="40" height="40"/><rect class="dg-cell" x="310" y="12" width="40" height="40"/><rect class="dg-cell" x="350" y="12" width="40" height="40"/><rect class="dg-cell" x="390" y="12" width="40" height="40"/><circle class="dg-token" cx="330" cy="32" r="13"/><text class="dg-token-text" x="330" y="36" text-anchor="middle">A</text><circle class="dg-token" cx="370" cy="32" r="13"/><text class="dg-token-text" x="370" y="36" text-anchor="middle">B</text><path class="dg-wait" d="M332 19Q350 4 368 18" marker-end="url(#dgb-w)"/><path class="dg-wait" d="M368 45Q350 60 332 46" marker-end="url(#dgb-w)"/><text class="dg-name" x="350" y="80" text-anchor="middle">A swap</text><text class="dg-label" x="350" y="99" text-anchor="middle">neither goes</text><rect class="dg-panel" x="0" y="135" width="220" height="115" rx="8"/><rect class="dg-cell" x="30" y="147" width="40" height="40"/><rect class="dg-cell" x="70" y="147" width="40" height="40"/><rect class="dg-cell" x="110" y="147" width="40" height="40"/><rect class="dg-cell" x="150" y="147" width="40" height="40"/><circle class="dg-token" cx="50" cy="167" r="13"/><text class="dg-token-text" x="50" y="171" text-anchor="middle">A</text><circle class="dg-token" cx="90" cy="167" r="13"/><text class="dg-token-text" x="90" y="171" text-anchor="middle">B</text><circle class="dg-token" cx="130" cy="167" r="13"/><text class="dg-token-text" x="130" y="171" text-anchor="middle">C</text><path class="dg-go" d="M63 167H75" marker-end="url(#dgb-g)"/><path class="dg-go" d="M103 167H115" marker-end="url(#dgb-g)"/><path class="dg-go" d="M143 167H168" marker-end="url(#dgb-g)"/><text class="dg-name" x="110" y="215" text-anchor="middle">A line</text><text class="dg-label" x="110" y="234" text-anchor="middle">all go together</text><rect class="dg-panel" x="240" y="135" width="220" height="115" rx="8"/><rect class="dg-cell" x="270" y="147" width="40" height="40"/><rect class="dg-cell" x="310" y="147" width="40" height="40"/><rect class="dg-cell" x="350" y="147" width="40" height="40"/><rect class="dg-cell" x="390" y="147" width="40" height="40"/><circle class="dg-token" cx="290" cy="167" r="13"/><text class="dg-token-text" x="290" y="171" text-anchor="middle">F</text><circle class="dg-token" cx="330" cy="167" r="13"/><text class="dg-token-text" x="330" y="171" text-anchor="middle">S</text><path class="dg-wait" d="M303 167H315" marker-end="url(#dgb-w)"/><path class="dg-go" d="M343 167H368" marker-end="url(#dgb-g)"/><text class="dg-name" x="350" y="215" text-anchor="middle">A faster follower</text><text class="dg-label" x="350" y="234" text-anchor="middle">leader goes, follower waits</text></svg><figcaption>Moves proposed on the same frame. Solid arrows go; dashed arrows wait.</figcaption></figure>

```python
def settle(moves):
    # start with every move going,
    # then remove what can't go until nothing changes
    going = set(moves)
    changed = True
    while changed:
        changed = False
        for m in moves:
            if m in going and not can_go(m, going):
                going.remove(m)
                changed = True
    return going
```

Every rule is monotone: a move only loses the right to go when another move stops. So the loop always ends on the same answer, the largest set of moves that can all go together, whatever order it visits them in. That's why the outcome never depends on which object the engine asked first, and why a player can predict it.

### Undo keeps snapshots, not commands

Command undo needs an inverse for every action, and here the world moves without the player: wind keeps blowing, creatures keep walking. Replaying input from a checkpoint costs as long as the time you rewind, and recording every frame costs too much memory. So undo is a stack of whole-room snapshots, taken before each click and when the rock arrives on a cell. Because every move takes whole frames, a snapshot restored at a frame boundary carries on exactly.

A snapshot reuses the previous one's entry for anything that didn't change, so it costs about what changed. Signals still in flight (a plate's press on its way to a ward) are part of the snapshot. The state jumps back at once, but the drawing glides things back along the route they took, so it reads as a rewind rather than a teleport.

### Saves keep story facts, not puzzle state

A saved crate position becomes garbage the moment a designer moves the crate. So a save holds only *persistent* variables (has this cutscene played? is this seal broken?), the last checkpoint and the cleared levels, and **loading is a restart at that checkpoint** with those facts applied. Saves survive level edits for free.

```python
def write(data):
    write_json(data, "slot.json.tmp")
    # keep the last good save; a crash at any point
    # leaves one readable file
    rename("slot.json", "slot.json.bak")
    rename("slot.json.tmp", "slot.json")

def read():
    for path in ["slot.json", "slot.json.bak"]:
        data = parse(path)
        # refuse a save from a newer game;
        # upgrade an older one a version at a time
        if data and data.version <= VERSION:
            return upgrade(data)
```

Each saved object is named by an ID a tool stamps when it's placed, never by its node path (which breaks on a rename), and a test scans every level for missing or clashing IDs.

### Smaller calls

- **A state chart decides when; code decides how.** Code only sets variables like `should_open`; the chart reacts, and entering a state plays its clip, which carries collision and sound too.
- **Cutscenes are states, not coroutines.** An `await` keeps its place on the call stack, where a restart can't reach it, so it would resume inside the next attempt.
- **No hidden global game state.** Screens get what they need handed in, so the game runs alone in tests and any room can be played on its own.
- **Code names the mechanic; the scene names its skin.** When the story moved from a factory to a forest, the tilter became an owl and no code was renamed.

## The team, and how we worked

| Who | Main work |
|---|---|
| shimeming (me) | story, level and mechanism design; engine, restart, save and undo; the team's workflow |
| RickyChou030 | audio and music, building chapter 1, cutscenes and credits, the web build, store page and trailer |
| tsai815 | crawler families, glass wards, the reach and greying cues, the twin prototype |
| tzuramisu | art: the rock, tiles and ponds, the yeti and flytrap, the isometric chapter map |

Four people, each working with Claude Code, in one repository. What kept that from turning into four codebases:

- **One set of instructions.** A shared `CLAUDE.md`, pull requests into a staging branch (only tagged releases reach main), and a review skill every branch runs before its pull request.
- **Decisions written down.** `docs/decisions.md` holds 140-odd entries, each what we chose and why, so a teammate's session doesn't re-argue a settled question.
- **Tools anyone can reuse.** 43 scripts for Claude sessions, from a room builder and a save-ID stamper to audio loudness checks and the level renderer behind the maps above.
- **Art without a bottleneck.** Art, timing and sound live in scenes the artist can open and tune in the editor, not in code.

About 590 automated tests guard the rules, from the Board's same-frame cases to a scan that every plate's press has a matching release.

## What I'd change

- **Saves diff against the scene's defaults**, so "set back to the old default" and "never changed" look the same. Change a default, and a player's save silently follows it.
- **Undo is exact only if every mechanism declares its half-done state.** A forgotten field is a silent desync that only a test catches; I'd generate that capture rather than hand-write it.
- **State chart guards are strings**, checked only at runtime. A typo fails while playing, not while compiling.
