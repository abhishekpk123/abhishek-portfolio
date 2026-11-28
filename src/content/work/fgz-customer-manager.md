---
title: FGZ Customer Manager
slug: fgz-customer-manager
client: Freakout Gaming Zone
type: Desktop app / Customer records
year: '2026'
summary: An offline card and token app for a gaming centre. Staff type how many tokens a customer takes; the app checks the card, deducts the count and logs it, with eight years of Excel history moved in.
role: Product design, build and data migration, Mank Studio
timeline: Seven phases to v1.0 on 9 May 2026, 15 releases since
status: In daily use, updated to v1.1.5 on 27 Nov 2026
stack: ['Electron', 'React', 'SQLite']
chips: ['15 releases since handover', '33 test cases passed']
draft: false
order: 3
---

## The short version

- **The business:** Freakout Gaming Zone sells game packages on cards. Customers spend them as tokens at the counter, so the card balance is the business.
- **The problem:** those balances lived in Excel sheets going back to 2018, with status shown by cell colour and packages typed as free text. Staff worked tokens out by hand.
- **What I did:** designed and built an offline Windows app that holds every card, issues tokens against the balance, handles top-ups and expiry, and logs every movement. I also led the move of eight years of records into it.
- **Where it is now:** delivered on 9 May 2026 and still in daily use, with 15 releases since, most of them installed by the centre from inside the app.

## Before

Customers buy a package, get a card loaded with games, and spend them as tokens at the counter. The records behind that were spreadsheets, and they showed their age:

- **Status by colour.** A red cell meant expired. The status column itself was used for notes.
- **Free text everywhere.** One package was written more than 35 different ways.
- **Gaps and repeats.** About one row in six in the main history file had no card number, and one card number appeared 13 times.
- **Numbers that could not be true.** Negative game balances, and a date stored as the year 1900.

The goal was not a fancier spreadsheet. It was to stop staff doing arithmetic at the counter, and to have an answer, for any card, to "how many games are left, and why".

## The brief and the limits

- **Offline, on one Windows PC.** No internet needed for anything at the counter.
- **The cards already in customers' hands.** Three card formats were in circulation, and all of them had to work.
- **Every change accountable.** Every token issued, every top-up and every token taken back is a logged transaction with the balance before and after.
- **A small, clear V1.** Staff accounts and analytics were written down as out of scope, so the first version could ship and be used.

## How it came together

Seven phases, each finished before the next began: the project scaffold, the database and its business rules, the screens and design tokens in Figma, the screens with mock data, wiring them to the real database, QA, and finally the installer.

The history needed its own track. The main file held 7,636 rows from 2018 to 2026. I wrote the migration scripts, and for the bulk history I wrote a cleaning brief for a data analyst: rule by rule how to read the free text, which source wins when two overlap, and a separate quarantine file for anything a person should check rather than a script guess. When the client added the amount each customer had paid, I rewrote the brief and ran a second round.

Legacy dates still needed repair after go-live, so I built a Fix Date Formats tool into the app. On the centre's PC it corrected 11,997 date values in one pass.

## Decisions that shaped it

### Check expiry every time a card is read

**The call.** There is no background job. Every time the app fetches a customer, it checks the expiry date first and marks the card expired if it has passed. On launch it sweeps every card once.

**Why.** An offline counter PC has no reliable scheduler. Checking on read means the screen can never show a stale "Active" card, so a customer cannot spend games that have expired.

### Accept the cards that already exist

**The call.** The app reads all three formats in use, `GC-00042`, `;200788?` and `200788`, at registration, in search and in navigation.

**Why.** Those cards were already in customers' wallets. Making the software read them cost the centre nothing; replacing them would have meant reissuing every card.

### Warn, but do not block

**The call.** When a deduction would leave three games or fewer, an amber warning appears. It does not stop the deduction.

**Why.** The customer is standing there with tokens in hand. The warning is the moment to offer a top-up, not a reason to hold up the queue.

### Top-ups never change the expiry date

**The call.** A top-up adds games and leaves the expiry date alone. Topping up an expired card clears the old balance, loads the new games and reactivates the card.

**Why.** That is how the centre's packages work. Putting the rule in the software means it is applied the same way every time, whoever is at the counter.

## What shipped

- **Customers:** register, search by card or mobile, edit, suspend and reactivate, with a full profile and history.
- **Tokens:** issue, top up and take back, each logged with the balance before and after.
- **Packages:** with their own validity, and editable by the centre since v1.1.3.
- **Data tools:** CSV export and import that skips duplicates, plus the Fix Date Formats tool.
- **Looking after itself:** an in-app updater and an automatic daily backup off the PC, timed to run before the centre closes.

## Results

- **In daily use** since handover on 9 May 2026, with transactions on the system still growing every week.
- **15 releases since handover,** from v1.0.1 on 15 May to v1.1.5 on 27 November. Most were installed by the centre through the in-app updater, with no visit needed.
- **Releases driven by the counter:** a staff note field, a redesigned customer profile, restoring an expired card, editable packages, and an update prompt staff cannot miss.
- **11,997 legacy dates** corrected on the centre's PC by one in-app tool.
- **33 test cases** passed before the first installer was built.

## What I'd do next

The records still hold customers with a blank package from the old sheets, and those are next to clean. After that, the simple daily summary for the owner and per-staff logins that V1 left out, so the history says who issued each token.

The ideas did not stop at this client either. The data model, the design system and the lessons from this build, such as having migrations and an updater ready from day one, went straight into Mank GTMS.
