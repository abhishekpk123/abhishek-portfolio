---
title: Mank Game Manager
slug: mank-game-manager
client: Freakout Gaming Zone
type: Desktop app / Game launcher
year: '2026'
summary: A game launcher for a gaming centre's counter PC. Staff type a game's name and launch it in one click, instead of hunting through a desktop full of icons.
role: Product design and development, Mank Studio
timeline: Jul to Aug 2026
status: v1.0 installed at the centre, v1.1 in progress from client feedback
stack: ['Electron', 'React', 'electron-store']
chips: ['Self-built updater', 'Shipped remotely']
draft: false
order: 5
---

## The short version

- **The problem:** many games installed on one Windows PC, and staff hunting through desktop icons and shortcuts to start the one a customer asked for.
- **What I did:** designed and built a one-screen launcher that finds the games on the PC by itself, lets staff search and launch in one click, and updates itself in the field.
- **Where it is now:** v1.0 handed over remotely with a PDF user guide and a feedback sheet. The client's feedback from real use became the scope for v1.1.

## Before

At Freakout Gaming Zone, several games run on the same Windows PC. When a customer asked for a game, staff searched the desktop and Start menu for the right shortcut. With enough games installed, that is a slow, error-prone moment at a busy counter.

## The brief and the limits

- **One job, done fast.** The PRD's test for every flow: staff can do it in under ten seconds without asking a developer.
- **Non-technical staff.** No settings to learn, no file paths to type.
- **A client in another city.** Handover, support and updates all had to work without a visit.
- **Deliberately not a booking system.** Play time, tokens and memberships were out of scope; that is a separate product.

## How it came together

A PRD first, approved by the client on 26 July 2026, then the build in phases. Some of the real problems, like the updater's behaviour, only showed up when testing on an actual Windows machine rather than in development.

v1.0 went to the client through Google Drive: the installer, a PDF user guide, and a Google Sheet for feedback with columns for screen, issue, status and my note. The client installed it on the centre's PC and sent feedback with screenshots of it running with their real games.

## Decisions that shaped it

### Find games where staff put them, not everywhere

**The call.** On first run the app scans the desktops and the Start menu, filters out anything that is not a game, and builds the list. A full scan of every installed program was considered and rejected.

**Why.** A system-wide scan picks up browsers, office apps and drivers, and staff would spend their first hour deleting entries. Shortcuts are where staff already look for games. The filter is a curated list, and real use kept improving it: at one point the launcher found its own shortcut and listed itself as a game.

### No native modules

**The call.** Reading shortcuts and pulling icons out of game files is done by small PowerShell scripts called from the app, not by native Node modules.

**Why.** Native modules have to be rebuilt against Electron's exact version, which is a common way for desktop builds to break. PowerShell is already on every Windows PC.

### A self-built updater

**The call.** The app checks GitHub Releases at launch, downloads the new version, verifies its checksum and installs it, through an updater I wrote instead of the standard package.

**Why.** Full control over what staff see and when the check runs. The honest trade-off: after a silent install, the app does not reopen by itself. Two fixes failed on real hardware, so the step is documented in the user guide, and staff reopen it once after an update.

### Reordering pauses while you search

**The call.** Staff can drag games into their own order in the grid, but dragging is switched off while a search is active.

**Why.** A search shows only some of the games. Reordering that filtered list would silently scramble where the hidden games sit, and staff would only notice later.

## What shipped

- **One screen:** every game on the PC, searchable by name, launched with one click.
- **Self-managing list:** add, edit, delete and reorder games; replace the auto-extracted icon with proper cover art.
- **Updates in the field:** checked at launch, verified and installed without a reinstall.
- **Handover kit:** installer, PDF user guide and a shared feedback sheet.

## Results

- **Real feedback after install,** through the shared sheet, with screenshots from the centre's own PC.
- **v1.1 scoped from that feedback:** bigger 16:9 Cover Flow cards with a softly pulsing glow on the active game (done), a background video or GIF per game behind Cover Flow, and settings to remap the app's own keys and choose single or double click to launch.

## What I'd do next

Fix the reopen-after-update step properly, since it is the one thing staff have to remember, and pull higher-resolution artwork automatically so the larger landscape cards do not rely on small Windows icons.
