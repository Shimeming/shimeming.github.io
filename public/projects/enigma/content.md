---
year: 2026
role: 'Game Designer, Developer & Manager'
category: 'Game'
stack: ['Godot', 'GDScript', 'Claude Code']
featured: true
projectName: 'Enigma'
coverImage: 'cover.png'
description: 'A team-built cozy puzzle game about a rock that cannot walk: wake the world around you and let it carry you to the party.'
overview: [
  'Led a team of four through a two-month build of a wordless pixel-art puzzle game in Godot: designed the story, levels and mechanisms (windflowers, vine pipes, gravity-tilting owls, linkable crawlers, stalking yetis), and set up the team workflow of reviewed PRs, shared design docs and a common Claude Code setup.',
  'Designed save, restart and undo around one primitive: each object puts its variables back and its state chart lands silently on the matching pose. Undo keeps whole-room snapshots at frame boundaries that share unchanged entries; the crash-safe JSON save keeps only story facts, so saves survive level edits.',
  'Replaced physics-based movement with a grid engine where every move takes whole frames and same-frame moves settle to a unique fixed point, so outcomes never depend on update order. Built with Claude Code: 68 of the 177 team commits, backed by 589 automated tests.'
]
links: [
  {
    href: 'https://shimeming.itch.io/enigma',
    icon: 'FaGamepad',
    description: 'Game'
  }
]
---

# Enigma
<iframe frameborder="0" src="https://itch.io/embed-upload/21533411?color=333333" allowfullscreen="" width="1280" height="760" title="Play Enigma on itch.io"></iframe>
