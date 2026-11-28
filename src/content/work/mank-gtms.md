---
title: Mank GTMS
slug: mank-gtms
client: Funtus Kids
type: Desktop app / Play-time tracking
year: '2026'
summary: The front desk of a kids' play area runs on it. Banked play hours on a card, a live timer for every child on the floor, and an alert the moment someone's time runs out, so every minute played is a minute billed.
role: Product design, build and data migration, Mank Studio
timeline: Built Sep to Oct 2026, live 23 Oct, six releases by 27 Nov
status: Live at the counter since 23 Oct 2026
stack: ['Electron', 'React', 'SQLite']
chips: ['4,459 customers migrated', 'Live since Oct 2026']
draft: false
order: 2
---

## The short version

- **The business:** Funtus Kids sells play time as memberships, a block of hours spent visit by visit. Play time is the product, so time that is not tracked is revenue that walks out the door.
- **The problem:** every membership lived in Excel, one workbook per validity period. A spreadsheet can hold a balance. It cannot run a clock for every child on the floor or warn anyone when time is up.
- **What I did:** designed the product, wrote its rules, moved 4,459 customers off Excel and shipped a Windows app for the front desk that times every child, deducts hours once at the end and backs itself up every night.
- **Where it is now:** live since 23 October 2026, with six releases in its first five weeks, each one shaped by what the shop asked for.

## Before

Funtus Kids is a soft-play area for young children. Parents buy a membership as a set number of hours, valid for a few months, and use it over many visits.

The records sat in Excel: one workbook per validity period, 4,532 rows across the three that were migrated. Cleaning them showed why a spreadsheet was not enough for a front desk. Dates had been swapped by a PC reading the month first, the same customer appeared more than once, and some rows had no card at all. There was no single view of who was on the floor, sorted by who was about to run out.

## The brief and the limits

Replace the workbooks with something the counter can trust on its busiest day:

- **One PC at the front desk, offline first.** Nothing at the counter waits for the internet. Backups leave the PC when a connection is there and wait quietly when it is not.
- **Designed for up to 50 children playing at once**, each with their own clock.
- **Nothing lost to a crash.** If the PC freezes or the power goes, every session comes back with the right time on it.
- **The old data comes with it,** duplicates, swapped dates and all, so every parent's remaining hours carry over.

## How it came together

I wrote the product requirements before building anything: the business rules, the data model and what was out of scope for version one. Every open question got a number and a written answer. By launch that was 293 numbered decisions, so any rule in the app can be traced to the reason behind it.

The screens started in Figma. I turned them into written specs that live next to the code, and designed the screens the file did not cover, such as Start Play, Edit Customer, backup settings and the update screen, directly in the build. I designed the app icon too.

Before go-live, the client's first feedback round (12 to 17 October) became ten revisions: a new calendar, an editable issue date, a choice of validity periods, custom plans and unlimited play, and support for the shop's new NFC cards. I cleaned the Excel records by hand, converted them and imported them on the shop PC at handover on 23 October.

## Decisions that shaped it

### Time comes from timestamps, not from a ticking counter

**The call.** A session stores when it started and when it was paused. Time left is worked out from those every second, and the balance moves exactly once, when the session ends.

**Why.** A counter that adds a second every second drifts the moment the app freezes or sleeps. Timestamps do not. The app also writes a heartbeat every 30 seconds, so after a hard crash a child is charged only up to the last heartbeat. I tested that by killing the app for 185 seconds mid-session. Parents are never overcharged, and the shop never gives time away.

### Warn early, and make the end impossible to miss

**The call.** A session card turns amber at 10 minutes left. At zero, a full-screen alert with a sound opens on whatever screen staff are using, and waits for someone to act.

**Why.** A quiet badge in a list is easy to miss with a queue at the desk. Time running out is the moment the shop either bills for extra play or loses it, so it gets the loudest treatment in the app and nothing else does.

### One card for a whole family, billed per child

**The call.** Added in v1.2 at the client's request: one card carries several named children, and hours are charged for each child actually playing. Staff pick children by name, never by typing a number.

**Why.** Siblings and friends share a card. Charging per child playing keeps billing fair to the parent and complete for the shop, and the record shows who played.

### A re-entry is not a sale

**The call.** Added in v1.4: customers re-entered from the old paper and Excel records are marked Needs review until someone checks them, and they are kept out of the new-sales figures.

**Why.** Staff were re-entering old customers with incomplete details. Counted as new memberships, they would show up as sales that never happened. The owner needs figures he can run the business on.

## What shipped

- **Live sessions:** every child on the floor with time left, sorted by who runs out first, with pause, end and group play.
- **Memberships:** fixed and custom plans, recharges, suspensions and a full history per customer.
- **Booked time:** staff can book a set time at check-in, and End Session opens by itself when it is reached, so nobody has to watch the clock for a parent.
- **One PIN, only where it matters:** no logins slowing the counter, and a single PIN in front of the actions that cannot be undone, like deleting or suspending a customer.
- **Exports in the shop's own format:** remaining time as hours and minutes, the way the old sheets kept it.
- **Nightly offsite backup** and in-app updates that staff install themselves, refused while any child is still playing.

## Results

- **4,459 customers** moved from three Excel workbooks into the app once duplicates were merged.
- **Live since 23 October 2026,** with six releases between 24 October and 27 November. From v1.3, shop staff install updates themselves with one button; on the shop PC the app is back 48 seconds after it closes to update.
- **A backup off the PC every night,** confirmed arriving every night from 19 to 25 November.
- **Tested well past a normal day:** 12,000 customers imported in about 4.4 seconds and 52 sessions timed at once on one front-desk PC.

## What I'd do next

WhatsApp messages for registration, expiry and birthdays are built and waiting on the shop's WhatsApp Business approval. Turning those on means parents hear about expiry before a membership lapses, not after. After that comes cloud sync, which version one deliberately left out so the shop got a dependable single-PC app first.
