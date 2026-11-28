---
title: Mank Game Manager
slug: mank-game-manager
client: Freakout Gaming Zone
type: Desktop app / Game launcher
year: '2026'
summary: A game launcher for a gaming centre's PC. Staff type a game's name and launch it in one click, on a Cover Flow showcase with a video behind every game, instead of hunting through a desktop full of icons.
role: Product design and build, Mank Studio
timeline: PRD approved 26 Jul 2026, v1.0 on 29 Jul, v1.1 on 6 Aug
status: v1.1 delivered 6 Aug 2026
stack: ['Electron', 'React', 'electron-store']
chips: ['3 days to v1.0', 'Shipped remotely']
draft: false
order: 5
---

## The short version

- **The problem:** many games installed on one Windows PC, and staff hunting through desktop icons and shortcuts for the one a customer asked for. The requirements called it "confusion and time delay at the counter".
- **What I did:** designed and built a one-screen launcher that finds the games on the PC by itself, lets staff search and launch in one click, and updates itself in the field.
- **How fast:** three days from the approved requirements to v1.0, and eight more to a v1.1 built entirely from the client's feedback.
- **Where it is now:** v1.1 delivered on 6 August 2026, with a Cover Flow showcase, a background video per game and controls the staff can set up themselves.

## Before

At Freakout Gaming Zone, several games run on the same Windows PC. When a customer asked for one, staff searched the desktop and Start menu for the right shortcut. With enough games installed, that is a slow, uncertain moment with a customer waiting.

## The brief and the limits

- **One job, done fast.** The test for every flow: staff can do it in under ten seconds without calling a developer.
- **Non-technical staff.** No settings to learn and no file paths to type.
- **A client in another city.** Handover, support and updates all had to work without a visit.
- **Deliberately not a booking system.** Play time, tokens and memberships stayed out of scope; that is a separate product.

## How it came together

The client approved the requirements on 26 July 2026, and v1.0 shipped three days later, on 29 July. It went to the client as a handover kit: the installer, a PDF user guide and a shared feedback sheet with columns for screen, issue, status and my note.

The client installed it on the centre's PC and sent feedback with screenshots of it running with their real games. That feedback became v1.1, shipped on 6 August:

- **Bigger 16:9 Cover Flow cards** with a softly pulsing glow on the selected game, matching the breathing-light effect in the client's reference app. Two rounds of sizing with the client before it was right.
- **A background video or GIF for each game,** muted by default, plus a default background staff can replace with their own.
- **Settings staff control:** remap the app's five shortcuts, with duplicate keys blocked, and choose single or double click to launch. Double click became the default at the client's request.
- **The centre's own logo** in the header in place of the text wordmark.

Every v1.1 feature passed a six-part QA run before release, including keybinding edge cases, every background across every game, a full restart and a regression pass on the v1.0 flows.

## Decisions that shaped it

### Find games where staff put them, not everywhere

**The call.** On first run the app scans the desktops and the Start menu, filters out anything that is not a game, and builds the list. A scan of every installed program was considered and rejected.

**Why.** A system-wide scan picks up browsers, office apps and drivers, and staff would spend their first hour deleting entries. Shortcuts are where staff already look for games, so the list starts out right.

### No native modules

**The call.** Reading shortcuts and pulling icons out of game files is done by small PowerShell scripts called from the app, not by native Node modules.

**Why.** Native modules have to be rebuilt against the exact Electron version, which is a common way for desktop builds to break. PowerShell is already on every Windows PC, so there is less that can fail on the client's machine.

### A self-built updater, tested on real hardware

**The call.** The app checks for a new release at launch, downloads it, verifies its checksum and installs it through an updater I wrote, instead of the standard package.

**Why.** Full control over what staff see and when. Testing on a real Windows machine caught a silent failure before release: the installer ran while the app was still open, Windows kept its files locked, and the update quietly did not apply. Now the app hands over to the installer and exits first. The one trade-off left is written into the user guide: after an update, staff open the app once by hand.

### Reordering pauses while you search

**The call.** Staff can drag games into their own order, but dragging is switched off while a search is active.

**Why.** A search shows only some of the games. Reordering that filtered list would silently scramble where the hidden games sit, and staff would only notice later.

## What shipped

- **One screen:** every game on the PC, searchable by name, launched with one or two clicks, in Cover Flow or a grid.
- **A showcase, not a folder:** 16:9 cards, a glow on the selected game and a background video per game.
- **A self-managing list:** add, edit, delete and reorder games, and replace any icon with proper cover art.
- **Settings for the staff:** shortcuts, click-to-launch and the default background.
- **Updates in the field:** checked at launch, verified and installed without a reinstall.
- **A handover kit:** installer, PDF user guide and a shared feedback sheet.

## Results

- **Three days** from approved requirements to v1.0, delivered remotely with no site visit.
- **Every feedback item shipped** in v1.1, eight days after v1.0.
- **A silent update failure caught in testing,** before it reached the centre, and fixed at the root.

## What I'd do next

Make the app reopen by itself after an update, since it is the one step staff have to remember, and pull high-resolution artwork automatically so the larger cards never fall back to small Windows icons.
