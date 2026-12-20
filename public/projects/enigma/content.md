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
## The idea

The core idea is "moving without moving". You are a rock that can't walk, so the only way forward is to use the things around you: wake them up, and let them carry you. Each new object is first shown on its own, so you learn how it behaves; later rooms ask you to combine them, in the right order, to get yourself through.

Our main principle was to keep the game intuitive. There are no words in it: players explore and work things out for themselves, and every rule is taught by sight, sound and animation.

I designed the story, the levels and the mechanisms, and built the core systems. I was also the project manager for our team of four, keeping the work on track and leading our discussions.

<iframe frameborder="0" src="https://itch.io/embed-upload/21533411?color=333333" data-poster="/projects/enigma/shots/title.webp" allowfullscreen="" width="1280" height="760" title="Play Enigma on itch.io"></iframe>

## Timeline

A journal of how the game evolved: how we got here from a game about a robot.

```timeline
# Prototype
2026-10-02 | The idea | We came up with the idea for a puzzle game about moving without moving.
2026-10-04 | Use Your Head | A week of throwaway web prototypes to find out whether one idea is fun: you are a robot's head that can't move on its own, so you hack machines, drive bodies and throw yourself across the room. We tried different mechanisms and camera views, and came away sure this direction was worth pursuing.
  image: /projects/enigma/history/prototype-2d.webp | 2D, from the side: the head, its signal ring, and a pair of legs to hack
  image: /projects/enigma/history/prototype-3d.webp | 3D, behind the head: riding a body to a cracked floor
  image: /projects/enigma/history/prototype-overlook.webp | From above: a yard of conveyor belts
2026-10-12 | A 3/4 view, and a story | To focus on puzzles we dropped the side view, which suits a platformer more than a puzzle game. We wanted the game to feel more like *Undertale*, with more storytelling and character, and mechanisms that fit the story. After many discussions we wrote one about robots and the end of the world: a robot company's factories leak a gas that puts the world to sleep, and twenty years later Coda, a defective robot head left in the scrapyard, wakes up when the power comes back. We then built a new prototype in a 3/4 view with Claude.
  image: /projects/enigma/history/prototype-factory.webp | The 3/4-view factory, with its two movement engines at the top right
  image: /projects/enigma/history/prototype-opening.mp4 | The prototype's opening: the head on its way to be scrapped, twenty years earlier (1.5× speed)
# Robot factory
2026-10-16 | Production starts | We started the real game in Godot and built the essential systems first.
  image: /projects/enigma/history/robot-title.webp | The factory-era title screen
2026-11-03 | First puzzles | With those systems in place we built our first puzzles. They weren't clever or much fun yet, but they were the first playable rooms in the engine.
  image: /projects/enigma/history/factory-room.webp | A factory-era room: crawler machines beside a conveyor belt
2026-11-16 | Keep only what we need | Some systems and mechanisms we had built weren't being used, and likely wouldn't be soon. With AI it's easy to build a lot; the hard question is what's needed, since every extra makes the code harder to maintain and is one more thing to support in each level. So we kept the minimum and corrected course as we went: the robot's body went, physics gave way to a grid, and the dialogue and text went too, since players might not have the patience to read it all and the game is more fun without it. | pivot
# Enchanted forest
2026-11-24 | A simpler world | With so little storytelling left, there was no reason to keep a complicated world of robots. We swapped it for a simpler, lighter and less confining one: a careless young witch is turned into a nut by a fairy, who steals her wand and enchants everything she passes. The factory's machines became forest things: fans became flowers, crates became stones, crawlers became ladybugs. | pivot
  compare: /projects/enigma/history/fan-room-factory.webp | /projects/enigma/history/fan-room-forest.webp | The same fan room in factory art (Nov 21) and forest art (Nov 24)
  compare: /projects/enigma/history/ice-room-factory.webp | /projects/enigma/history/ice-room-forest.webp | An ice rink of crawlers, before and after the reskin
  image: /projects/enigma/history/opening-comic.webp | The new opening, a comic page: the witch, the fairy and the stolen wand
2026-12-11 | Rooms that survived playtesting | Chapter 1 is rebuilt from 31 rooms designed and playtested in a web demo first, and the old rooms are deleted.
  image: /projects/enigma/history/chapter1-gust.webp | Gust, chapter 1's first room after the rebuild
  image: /projects/enigma/history/chapter1-relay.webp | Relay, the room after it
2026-12-12 | A mossy rock | After several rounds of discussion and many drafts, we finally knew what our hero looks like: a mossy rock.
  image: /projects/enigma/history/rock-idle.mp4 | The rock at rest, between gestures
2026-12-13 | A party to get to | We updated the story: the rock is invited to a party with its friends, sets off with a present, and tumbles down a hill into the forest. The opening is now this short animation.
  image: /projects/enigma/history/rock-opening.mp4 | The opening, from the invitation to the fall
# Frost and release
2026-12-14 | The frost chapter | A new scene and a new set of levels, the Frost Wilds: a snowy backdrop and new mechanisms, yeti cubs that stalk you and flytraps that bite.
  image: /projects/enigma/history/frost-rooms.webp | Level 2-1, the first frost level: a yeti cub among snowy boulders
2026-12-15 | Demo day | We shared the game with the class and with game developers from the industry, and released version 0.2.0 on itch.io the same day.
```

## Gallery

### In motion

```gallery
/projects/enigma/clips/wind-and-seals.mp4 | Windflowers blow the rock along, and a chime shatters a glass ward
/projects/enigma/clips/crawler-and-pipe.mp4 | A linked crawler pushes, and a vine pipe carries what it swallows
/projects/enigma/clips/owl-gravity.mp4 | Turning the owl tilts the room's moonlight gravity
/projects/enigma/clips/frost-creatures.mp4 | The Frost Wilds: yeti cubs stalk and flytraps bite
```

### Rooms

```gallery
/projects/enigma/shots/meadow-wind.webp | Windflower Meadow, where a carved stone teaches Backspace
/projects/enigma/shots/crawler-ward.webp | A plate's tether runs to the ward it opens
/projects/enigma/shots/vine-pipe.webp | A vine pipe across the dark wood
/projects/enigma/shots/owl-gravity.webp | The owl on its stump, before a turn
/projects/enigma/shots/flytrap-meal.webp | A flytrap guards the path until it's fed a pinecone
```

### Level maps

```gallery
/projects/enigma/levels/level1-1.webp | 1-1 Windflower Meadow, six rooms
/projects/enigma/levels/level1-2.webp | 1-2 Logging Glade, six rooms
/projects/enigma/levels/level1-3.webp | 1-3 Old Wood, six rooms
/projects/enigma/levels/level1-4.webp | 1-4 Root Hollow, six rooms
/projects/enigma/levels/level1-5.webp | 1-5 Fairy Grove, seven rooms
/projects/enigma/levels/level2-1.webp | 2-1 The Yeti Hunts, four rooms
/projects/enigma/levels/level2-2.webp | 2-2 The Flytraps Feed, five rooms
/projects/enigma/levels/level2-3.webp | 2-3 The Yeti Post, four rooms
```

## Architecture: decisions and why

A few designs from building the game that I find interesting. The game is made in Godot 4, and the code below is simplified pseudocode.

### Restart, load and undo are one operation

Each object's behaviour is a state chart, built with the [Godot State Charts](https://github.com/derkork/godot-statecharts) addon: code only sets variables like `should_open`, and the chart decides when to react. Every object that changes in play also has a small child node, a *Resettable*, that records its variables as the level designer placed them and can put them back. Restart, load and undo only differ in where the variables come from:

<figure class="md-diagram"><svg width="640" viewBox="0 0 640 300" role="img" aria-label="Restart, load and undo each choose where variables come from, then run the same Resettable: put back variables, reset state charts, and land on the final pose silently."><defs><marker id="dgp-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="dg-head" d="M0 0L10 5L0 10z"/></marker></defs><rect class="dg-box" x="10" y="10" width="190" height="58" rx="8"/><text class="dg-name" x="105.0" y="35" text-anchor="middle">Restart</text><text class="dg-label" x="105.0" y="55" text-anchor="middle">values as designed</text><path class="dg-line" d="M105.0 68V106" marker-end="url(#dgp-a)"/><rect class="dg-box" x="225" y="10" width="190" height="58" rx="8"/><text class="dg-name" x="320.0" y="35" text-anchor="middle">Load</text><text class="dg-label" x="320.0" y="55" text-anchor="middle">design + saved facts</text><path class="dg-line" d="M320.0 68V106" marker-end="url(#dgp-a)"/><rect class="dg-box" x="440" y="10" width="190" height="58" rx="8"/><text class="dg-name" x="535.0" y="35" text-anchor="middle">Undo</text><text class="dg-label" x="535.0" y="55" text-anchor="middle">a room snapshot</text><path class="dg-line" d="M535.0 68V106" marker-end="url(#dgp-a)"/><rect class="dg-key" x="10" y="110" width="620" height="100" rx="10"/><text class="dg-name" x="30" y="138">Resettable, on every object that changes</text><text class="dg-step" x="30" y="166">1. put back every object's variables</text><text class="dg-step" x="30" y="190">2. reset every state chart; its Init state picks the pose</text><path class="dg-line" d="M320 210V238" marker-end="url(#dgp-a)"/><rect class="dg-box" x="160" y="242" width="320" height="48" rx="8"/><text class="dg-name" x="320" y="271" text-anchor="middle">Final pose, no clip replayed</text></svg><figcaption>Each feature only chooses where the variables come from; the two passes do the rest.</figcaption></figure>

Once the variables are back, every state chart restarts from an *Init* state that jumps straight to the state they call for. So no feature needs its own deserializer, no mechanism needs an inverse for each action, and a restart lands on the open door instead of watching it open again. The passes run in that order (every object's variables first, then every chart) because a chart reset early would read a neighbour's stale value.

**Why this way.** Restart, load and undo all answer the same question: what should every object look like right now? We wanted each new mechanism to answer it once, by listing its variables, and borrowed the two-pass reset from [MonoFSM](https://github.com/RED-CANDLE-GAMES-CO-LTD/MonoFSM), the state machine library behind *Nine Sols*. What we weighed:

- **Separate code for each feature**: every mechanism would need a reset, a loader and an undo, three paths that drift apart as the game grows.
- **Saving the state charts themselves** (the addon can serialize them): the saved internals break whenever someone edits a chart, while a few chosen variables don't.
- **Playing each object's clips back to its state**: a restart would replay every door opening. The *Init* state jumps straight to the end instead.

### A grid Board instead of physics

Our first version moved things with Godot physics, and the special cases piled up in glue code. We replaced it with a grid where time is counted in whole frames: every move takes a whole number of them, and speeds come in three tiers (10, 20 and 40 frames a cell) so things on different tiers still meet on whole cells.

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

One move stopping can only stop others, never let one go that couldn't before. So the loop always ends on the same answer, the largest set of moves that can all go together, whatever order it visits them in. That's why the outcome never depends on which object the engine asked first, and why a player can predict it.

**Why this way.** By mid-November most of our mechanisms (crawlers, moving walls) already moved in cells, and the bugs lived in the glue that made physics behave like a grid. What we weighed:

- **Keep Godot physics**: smooth motion for free, but each new mechanism brought new special cases: things backing off each other, ties broken by object ID, shapes shrunk by a pixel so neighbours don't touch.
- **Turn-based, everything waiting for one beat**: undo becomes trivial, as in Sokoban or *Baba Is You*, but the world would stop between moves, and we wanted wind and creatures to keep their own timing while you watch.
- **A grid in real time, on whole frames** (what we chose): one rule replaces the special cases (a move claims its cell when it starts), outcomes are exact, and undo can rely on that. The cost was a large rewrite, and some physical feel, like drifting and coasting, is gone.

### Undo saves the whole room, not each action

Undo is a stack of whole-room snapshots, taken before each click and when the rock arrives on a cell. Because every move takes whole frames, a snapshot restored at a frame boundary carries on exactly.

A snapshot reuses the previous one's entry for anything that didn't change, so it costs about what changed. Signals still in flight (a plate's press on its way to a ward) are part of the snapshot. The state jumps back at once, but the drawing glides things back along the route they took, so it reads as a rewind rather than a teleport.

**Why this way.** The usual undo methods assume the world only changes when you act. Here it keeps moving: wind keeps blowing, creatures keep walking. What we weighed:

- **Reversing each action**, as text editors do: every mechanism would need an exact reverse for every action, and one click can set off a chain (a flower blows a crate into a pipe, and the pipe carries it onto a plate). Those reverses are where undo systems break.
- **Recording every frame**, as *Braid* does: far more memory than our coarse steps need.
- **A snapshot plus a replay of the player's input**, as our web prototype did: rewinding takes as long as the time rewound, and every mechanism has to replay exactly from input alone.
- **Whole-room snapshots** (what we chose): a room has a few dozen objects, so a copy is cheap, and putting one back reuses the restart path above.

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

A save also has to name each object it remembers. A node's path in the scene breaks when the node is renamed or moved, and Godot does give every node in a scene an ID of its own, but scripts can't read it. So we made our own: an editor tool stamps a save ID on each object when it's placed, and a test scans every level for missing or clashing IDs.

**Why this way.** Levels kept changing all through development, so a save had to survive those edits. What we weighed:

- **Saving each object's full state**: every mechanism would need code to save and restore itself, and a save would break the moment its level changed.
- **Naming objects by hand-typed IDs**: they get forgotten, or copied along with a pasted object.
- **Godot's built-in typed JSON**: it keeps types, but its type tags are unreadable. Ours is plain JSON a person can open and fix, and each value is turned back into its variable's type on load.
- **Writing the file in place**: a crash mid-write would leave nothing. Writing a new file and keeping the last good one as a backup means there's always one to read.

### No singletons

Godot's usual way to share state between scenes is an *autoload*, a singleton any script can reach. We wrote none (the one autoload left comes with a camera addon, which requires it). The main scene never unloads and swaps the screens in and out; a screen talks to it only through signals and gets what it needs handed in.

**Why this way.** An autoload lives for the whole run. That cost us in three places:

- **Tests**: all our tests run one after another in a single Godot process, so a singleton would carry state from one test into the next, and it's hard to swap for a stand-in.
- **Restart and undo**: anything global would be one more thing both have to put back.
- **Working on one room**: with nothing global to set up first, any room or screen can be built and played on its own, which is how we test a room while designing it.
