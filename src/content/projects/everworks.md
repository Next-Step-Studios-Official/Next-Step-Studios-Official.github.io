---
title: Everworks
tagline: A 2D incremental management game where the interface is the game.
status: In development
category: Games
summary: An original 2D, interface-driven incremental management and simulation game, being built in Godot 4.7.2 with GDScript. A free testing build for Windows, Linux, macOS and Android is published on itch.io; the finished game is planned to be paid.
order: 6
updated: 2026-12-08
---

## What Everworks is

**Everworks** is an original 2D incremental management and simulation game. The name is
**provisional** and can change later.

The entire game takes place through user interface screens. There is no traditional player
character, no walking, running, jumping or open-world exploration, and no movement-based
gameplay. The interface is the game.

The player manages an evolving operation that combines:

- factory and production management;
- laboratory and research systems;
- business and resource management;
- facility and machine management;
- object evolution and combinations;
- incremental progression;
- automated production;
- interactive challenges;
- random events.

The game should be relaxing to observe while remaining engaging and challenging to play. The
player watches systems operate, interacts with objects and machines, manages resources, makes
decisions, researches technologies, unlocks upgrades and expands the operation.

## At a glance

| | |
| --- | --- |
| **Project** | Everworks (provisional name) |
| **Category** | Games |
| **Status** | In Development |
| **Game type** | 2D UI-driven incremental management and simulation |
| **Engine** | Godot 4.7.2 |
| **Language** | GDScript (Godot Script), statically typed where practical |
| **Development environment** | Godot Engine installed through Steam |
| **Approach** | AI-assisted development; the project owner is learning Godot and GDScript |
| **Currency** | Exactly one |
| **Initial platforms** | Windows, Linux, macOS, Android |
| **Later platforms** | iPhone, iPad |
| **Testing build** | 7 December 2026 — free, unsigned, published on itch.io |

## Project status: an early testing build exists

Everworks is no longer only a design document. A Godot 4.7.2 project exists, and a first
testing build was exported for Windows, Linux, macOS and Android on **7 December 2026**.

- The build is playable: facilities produce, the Market sells, upgrades and research cost
  currency, and achievements and statistics track the run.
- It is **very early**. This is a testing build published for feedback, not a beta, a demo
  or a release candidate.
- It is **free**. The finished game, or at least parts of it, is planned to be paid.
- Every platform build is **unsigned**, so Windows and macOS warn before they will run it.
  The download section above has the exact steps for each platform.
- The build **does not save**. Debug exports are session-only by design; release builds will
  persist progress and statistics.
- Random events, challenges, offline progression and audio content are **not in this build**
  yet. The sections below describe the design; where something is not in the build, this
  page says so rather than implying it works.

Screenshots taken from the build itself are on the
[itch.io page](https://pandagamerteen8.itch.io/everworks), and the source is in the
[Everworks repository](https://github.com/Pandagamerteen08/everworks).

## Design pillars

- **The interface is the whole game.** Every action happens in a panel, menu or interactive
  object on screen.
- **One cohesive operation, not a collection of minigames.** New systems connect meaningfully
  to existing progression instead of sitting beside it.
- **Busy but calm.** The screen should feel alive — machines running, objects moving, numbers
  ticking — without becoming cluttered or stressful.
- **Active and passive play.** Systems keep working on their own, and direct interaction can
  improve them. The player is never required to click every machine constantly.
- **Forgiving failure.** Poor decisions cost time and efficiency, not the whole save.
- **Original identity.** Reference games supply individual mechanics and design ideas only.
  Everworks does not copy their artwork, branding, names or complete designs.

## What the player does

- develops the operation;
- purchases machines;
- upgrades existing systems;
- produces objects;
- collects objects;
- researches technologies;
- discovers new production methods;
- combines objects;
- evolves objects;
- expands production;
- automates systems;
- completes challenges;
- responds to random events;
- improves operational efficiency.

## Reference games

These are references for **individual mechanics and design ideas**, not templates for the whole
game:

- Will It Crush?
- Idle Miner Tycoon
- Idle Supermarket
- Idle Egg Factory
- Lifting Hero
- Hooked Inc.
- Merge Tower Bots
- Steering Wheel Evolution
- Brain Test
- Flow Free

The mechanics studied across them are incremental progression, automated production,
satisfying interactions, object evolution, combining objects, resource management, machine
upgrades, research, idle progression, offline earnings, random events and simple but engaging
challenges.

Everworks must not become a direct clone of any of them. The objective is an original
experience with its own identity.

## Production

Production supports both automatic and manual interaction.

**Automatic production**

- machines produce objects over time;
- production rates can be upgraded;
- machines can become more efficient;
- additional production systems can be unlocked;
- automation can improve existing processes.

**Manual production**

- the player clicks, taps and interacts with objects;
- manual actions generate rewards;
- player interaction can improve production;
- some activities require direct involvement.

The game must balance passive and active play. Players should not have to interact constantly
with every production system.

## Objects and resources

Objects have different purposes and some have more than one use:

- selling for currency;
- upgrading machines;
- research;
- combining;
- evolution;
- collection;
- unlocking additional systems;
- completing challenges.

Different objects have different characteristics and functions. The object system is designed
to be flexible enough to add objects and mechanics in future updates.

## Currency: exactly one

There is **exactly one currency in the entire game**. This is a firm design decision. No second
spendable currency will be introduced.

Other resources, materials, production objects, collectibles and research requirements are
allowed, but only one thing functions as money.

**Earned through**

- automatic production;
- manual interaction;
- challenges;
- research discoveries;
- milestones;
- other gameplay activities.

**Spent on**

- machine upgrades;
- research;
- production improvements;
- automation;
- expansion;
- unlocking new functionality.

The economy is designed to support long-term progression rather than a short burst.

## Progression: four upgrade approaches

The game combines four approaches, and they work together:

1. **Individual upgrades** — straightforward improvements to production, efficiency, machines
   and other systems.
2. **Upgrade trees** — branching progression with increasingly advanced improvements.
3. **Evolution** — machines and objects evolve into more advanced versions.
4. **Combinations** — objects are merged or combined into new or improved objects.

Progression should produce meaningful gameplay improvements and visible feedback. Upgrades that
only increase a number without a noticeable effect are to be avoided.

## Expansion: three directions

- **Vertical** — improving existing machines, production systems and operations.
- **Horizontal** — unlocking additional machines, departments, production lines and gameplay
  systems.
- **Evolutionary** — transforming existing objects and systems into advanced versions.

The three complement one another rather than competing for attention.

## Research

Research is a major progression system. It can unlock:

- new machines;
- new production methods;
- new objects;
- new combinations;
- efficiency improvements;
- automation;
- additional interface features;
- new challenges;
- advanced systems;
- new upgrades;
- additional gameplay possibilities.

Research provides long-term objectives. It does **not** introduce a second spendable currency.

## Offline progression

Offline progression is required, and Clicker Heroes is the reference for the general
experience.

Progress is calculated from the time elapsed since the previous session, using saved timestamps.
Different systems behave differently while the game is closed:

- certain machines continue producing;
- certain resources continue accumulating;
- some automated processes continue operating;
- some activities pause;
- some events are evaluated when the player returns.

Offline progression must work **without an internet connection**. It needs no server and no
continuously running background process, and it is balanced with sensible limits so a long
absence does not break the economy.

## Random events

Random events are one of the first major challenge systems, in four categories:

- **Positive** — production bonuses, unexpected rewards, discoveries, temporary improvements.
- **Negative** — machine malfunctions, production interruptions, resource shortages, temporary
  efficiency reductions.
- **Decision** — situations requiring a choice, with risk and reward and different outcomes.
- **Environmental** — conditions that change production, resources or system behaviour for a
  time.

Events create interesting situations without being unfair. Frequency and severity are
configurable.

## Challenges

Eventually the game includes production targets, optimisation challenges, resource management,
puzzles, milestones and random events.

The initial priorities are:

1. random events;
2. resource management;
3. production optimisation.

Further challenge types are added as development progresses.

## Failure and recovery

The game is forgiving. Ordinary decisions must not permanently destroy progress.

Consequences may include reduced production, temporary malfunctions, resource shortages,
efficiency reductions, temporary restrictions and missed opportunities. Every consequence has a
recovery path. The game should encourage experimentation rather than punish it.

## Presentation and interface

Everworks is entirely 2D and UI-driven. It may include:

- interactive panels and buttons;
- machine displays and animated production systems;
- resource indicators, progress bars and currency displays;
- upgrade and research menus;
- object collections and production indicators;
- challenge interfaces and event notifications;
- statistics and interactive objects.

Machines and systems operate independently where appropriate. Objects animate, change, evolve
and respond to interaction. The screen should feel alive without becoming cluttered.

## Technology

- **Engine:** Godot 4.7.2, the initial project target.
- **Development environment:** the Steam version of Godot.
- **Language:** GDScript as the primary and only planned gameplay language, statically typed
  where practical. C# is not the primary gameplay language.
- **Dependencies:** built-in Godot functionality wherever possible; unnecessary plugins and
  external dependencies avoided.

If the installed Godot version differs from 4.7.2, the discrepancy is identified before any
version-specific decision is made. The project is not silently migrated to another version.

## Planned project structure

A simple, beginner-friendly layout:

```text
Everworks/
├─ project.godot
├─ README.md
├─ scenes/
│  ├─ main/
│  ├─ menus/
│  ├─ gameplay/
│  └─ ui/
├─ scripts/
│  ├─ systems/
│  ├─ production/
│  ├─ progression/
│  ├─ events/
│  └─ ui/
├─ assets/
│  ├─ images/
│  ├─ audio/
│  └─ fonts/
├─ data/
└─ addons/
```

Additional folders are introduced only when the project genuinely needs them.

## Platforms and input

The testing build covers **Windows, Linux, macOS and Android**. **iPhone and iPad** remain
future targets, and need the appropriate Apple development and signing environment.

The project is architected for cross-platform compatibility from the start:

- responsive interface layouts;
- mouse, keyboard and touch input where appropriate;
- no reliance on keyboard-only interaction;
- iOS builds will need the appropriate Apple development and signing environment.

## Performance

Performance is a major priority, and the game is designed for weaker hardware:

- low RAM consumption and low CPU usage;
- efficient production calculations and interface updates;
- minimal unnecessary processing and efficient memory allocation;
- fast startup, smooth animations and stable frame rates;
- a target of 60 FPS on supported hardware where practical.

Actual performance will be **measured**, not estimated, and tested in exported builds rather
than judged only inside the Godot editor. An Amazon Echo Show 5 (second generation) may be
investigated as an experimental test device if its modified software environment supports the
Android build; it is not a guaranteed deployment target.

## Development approach

Development is incremental. The intended order is:

1. create the Godot project;
2. configure the project;
3. establish the initial interface;
4. implement one production system;
5. implement one object;
6. implement the single currency;
7. implement an upgrade;
8. implement basic research;
9. implement object combinations and evolution;
10. implement random events;
11. implement resource management;
12. implement saving and loading;
13. implement offline progression;
14. expand the gameplay systems;
15. add visual effects and audio;
16. optimise performance;
17. test across platforms.

Every system is not built at once. The first goal is a small, functional, playable foundation.

## Milestones

A milestone is ticked only when the thing it describes exists. The first five do; the rest
do not.

- [x] **1. Game concept and design foundation** — this page records the design.
- [x] **2. Godot project setup** — the Godot 4.7.2 project, export presets and menu and
      game scenes exist.
- [x] **3. Initial UI prototype** — the interface exists and is playable, with the main
      menu, settings, credits screen and the game screen itself.
- [x] **4. Production system** — facilities produce on a timer, and the player can sell
      the output and watch the rates change.
- [x] **5. Currency and upgrades** — one currency, facility upgrades with rising costs,
      and the Market that converts stock into it.
- [ ] **6. Research and progression** — research is playable; the upgrade tree is not
      built yet.
- [ ] **7. Random events and challenges** — the first event and challenge systems.
- [ ] **8. Saving and offline progression** — debug exports are session-only; the save
      file and offline calculation are not finished.
- [ ] **9. Visual and audio development** — effects, animation and sound.
- [ ] **10. Performance testing** — measurements from exported builds.
- [ ] **11. Cross-platform preparation** — Windows, Linux, macOS and Android exports exist;
      the layouts are not yet fully responsive at every interface scale and window size.

A milestone is ticked only when the thing it describes actually exists.

## Documentation and learning

The project owner is new to Godot and game development, so documentation for this project must
be accessible to beginners. When implementation begins, the working notes and AI assistance
should provide:

- complete GDScript files, not unexplained fragments;
- exact file names and folder locations;
- project configuration instructions;
- Godot editor instructions;
- required plugins, if any, and why;
- asset requirements;
- testing instructions;
- debugging help;
- performance guidance;
- export instructions.

Important decisions and code are explained in plain language. The architecture stays modular
and maintainable without unnecessary complexity.

## Offline and privacy requirements

The core game must work without an internet connection: starting the game, production,
currency, research, upgrades, saving, loading, challenges, random events and offline
progression.

The game does not require accounts, servers, advertisements or online authentication. Any
future online functionality must remain optional.

## Development tools

- **Git** for version control, with **GitHub Desktop** as an optional graphical interface.
- Graphics editing software if needed.
- Audio editing software if needed.

Godot plugins are installed only when they solve a specific requirement, and are evaluated for
platform compatibility, performance, maintenance and licensing first.

## Naming and copyright

**Everworks** is a provisional project name and may change.

Copyright © 2026 Candler Shaw. All rights reserved. Developed under the name Next Step Studios.
