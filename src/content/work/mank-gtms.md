---
title: Mank GTMS
slug: mank-gtms
client: Funtus Kids
type: Desktop app / Play-time tracking
year: '2026'
summary: The front desk of an indoor playground in Bengaluru runs on it. Banked play hours on an NFC card, a live timer for every child on the floor, and an alarm the moment someone's time runs out.
role: Product design and development, Mank Studio
timeline: Jun to Oct 2026, then six releases by 27 Nov
status: Live at the counter since 23 Oct 2026
stack: ['Electron', 'React', 'SQLite']
chips: ['4,459 customers migrated', 'Live since Oct 2026']
draft: false
order: 2
---

## The short version

- **The problem:** Funtus Kids sold play time as banked hours and tracked its memberships in Excel. A spreadsheet holds a balance, but it cannot show, at a glance, whose time is about to run out.
- **What I did:** designed and built a Windows app for the front desk that times every child on the floor, deducts the hours once at the end, warns staff before time runs out and backs itself up every night.
- **Where it is now:** live since 23 October 2026, with 4,459 customers moved over from the old workbooks and six releases shipped through its own updater.

## Before

Funtus Kids is a soft-play playground in Bengaluru for children from about 1 to 12. Parents buy a membership as a block of hours, valid for a few months, and spend it visit by visit.

All of that lived in Excel: one workbook per validity period, 4,532 rows across the three that were migrated. A spreadsheet can hold a balance, but it cannot run a clock. There was no single view of the children on the floor, sorted by who was about to run out, and no warning when someone did.

## The brief and the limits

Replace the workbooks with something the counter can trust. In practice that meant:

- **One PC at the front desk, offline first.** The database lives on that PC and nothing at the counter waits for the internet. Backups and messages go out when a connection is there and wait quietly when it is not.
- **Up to about 50 children playing at once**, each with their own clock.
- **Nothing lost to a crash.** If the PC freezes or the power goes, every session has to come back with the right time on it.
- **The old data had to come with it,** duplicates and all.

## How it came together

I wrote the PRD before drawing anything: the business rules, the data model and what was out of scope. It is on its 24th revision now. Every open question got a number and a written answer, which is how a project ends up with 293 numbered decisions instead of a pile of chat threads.

The screens were designed in Figma, built from a component library that ended at 59 parts, and each screen has a written spec in the repository next to the code. I then built it in ten phases with Claude Code, each phase closed by tests on a throwaway database. Real customer data never touched a test.

The app went to the client on 23 October 2026. After that the client used it and asked for changes, and those became releases: v1.1 on 30 October through to v1.5 on 27 November, each one installed through the app's own updater.

## Decisions that shaped it

### Time comes from timestamps, not from a ticking counter

**The call.** A session stores when it started and when it was paused. The time left is worked out from those every second, and the balance moves exactly once, when the session ends.

**Why.** A counter that adds a second every second drifts the moment the app freezes, sleeps or crashes. Timestamps do not. The app also writes a heartbeat every 30 seconds, so after a hard crash a child is charged only up to the last heartbeat. We tested that with the app killed for 185 seconds.

### Warn early, and make the end impossible to miss

**The call.** A session card turns amber at 10 minutes left. At zero, a full-screen alert opens with a sound, on whatever screen staff are on, and waits for someone to act.

**Why.** A quiet badge in a list is easy to miss with a queue at the desk. Running out of time is the one moment the shop loses money or annoys a parent, so it gets the loudest treatment in the app and nothing else does.

### One card for a whole family

**The call.** Added after launch at the client's request: one card can carry up to ten named children, and the hours are billed per child actually playing.

**Why.** Siblings share a membership. Staff pick which children are playing by name, never by typing a number, so the record says who played and the bill can be checked later.

### Fewer roles, one gate

**The call.** The first version had separate Staff and Admin logins. The client asked for no logins at all, so now one Admin PIN guards only the things that cannot be undone: deleting or suspending a customer, replacing data, changing PINs.

**Why.** At a busy counter, logging in and out is friction nobody wants. The PIN sits exactly where a mistake is expensive. Building this also turned up a real hole during testing: one endpoint could replace the Admin PIN from the login screen. It was closed, and PIN attempts are now throttled, before it ever reached the shop.

## What shipped

- **Live sessions:** every child on the floor with time left, sorted by who runs out first, with pause, end and group play.
- **Memberships:** four fixed plans plus custom ones, recharges, suspensions and a full transaction history per customer.
- **Booked time:** staff can book a set time at check-in (30 minutes to 3 hours, or a custom time), and End Session opens by itself when it is reached.
- **Needs review:** customers re-entered from the old records are frozen until someone checks them, so they never show up as a new sale.
- **Backups:** a nightly archive sent to a private Telegram channel the client owns, plus CSV export and import.
- **Updates:** checked at launch and refused while any child is still playing.

## Results

- **4,459 customers** moved from three Excel workbooks into the app once duplicates were merged. A restore drill later matched 4,535 customers exactly.
- **4,703 customers and 421 transactions** on the system by 19 November, carried safely through two updates that day.
- **12,000 test customers** imported through the screen in about 4.4 seconds, and **52 live sessions** run at once in the final testing phase.
- **Live since 23 October 2026**, with six releases in the first five weeks, all installed through the app's own updater with no visit to the shop.

## What I'd do next

WhatsApp messages for registration, expiry and birthdays are built but switched off, waiting on the shop's WhatsApp Business setup. That is the next thing to turn on. The bigger step after it is cloud sync, which the PRD deliberately left out of version one so the shop got a reliable single-PC app first.
