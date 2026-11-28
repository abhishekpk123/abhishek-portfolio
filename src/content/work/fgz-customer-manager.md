---
title: FGZ Customer Manager
slug: fgz-customer-manager
client: Freakout Gaming Zone
type: Desktop app / Customer records
year: '2026'
summary: An offline customer and token app for a gaming centre in Kerala. Staff type how many tokens a customer takes; the app checks the card, deducts the count and logs it.
role: Product design and development, Mank Studio
timeline: Seven phases, delivered 9 May 2026
status: Installed at the centre, staff trained at handover
stack: ['Electron', 'React', 'SQLite']
chips: ['Offline by design', '33 test cases passed']
draft: false
order: 3
---

## The short version

- **The problem:** Freakout Gaming Zone sells game packages on cards, and staff worked out token balances by hand from records going back to 2018.
- **What I did:** designed and built an offline Windows app for the counter that holds every card, issues tokens against the balance, handles top-ups and expiry, and keeps a full history per customer.
- **Where it is now:** installed on the centre's PC with staff trained, delivered on 9 May 2026. It later became the base for Mank GTMS.

## Before

Customers at Freakout Gaming Zone buy a package (Basic through to Mega), get a card loaded with games, and spend them as tokens at the counter. The records behind that were manual: balances worked out by hand, expiry checked by eye, and a customer history spread across files from 2018 to 2026.

The goal was not a fancier spreadsheet. It was to stop staff doing arithmetic at the counter, and to have an answer, for any card, to "how many games are left, and why".

## The brief and the limits

- **Offline, on one Windows PC.** No internet needed for anything. The database lives on the machine.
- **The cards already in customers' hands.** The centre had three card formats in circulation, and all of them had to work.
- **Every change auditable.** Every token issued, every top-up and every token taken back is a logged transaction with the balance before and after.
- **A small, clear V1.** Staff accounts, walk-in sessions and analytics were written down as out of scope, so the first version could ship and be used.

## How it came together

Seven phases, each finished before the next began: the project scaffold, the database and its fourteen business rules, the Figma screens and design tokens, the screens with mock data, wiring them to the real database, QA, and finally the installer.

The history needed its own track. The centre's records ran from 2018 to May 2026, about 7,600 older rows and 358 recent ones, with package and amount written as free text. I wrote a cleaning brief for a data analyst: rule by rule how to read the free text, which source wins when they overlap, and a separate quarantine file for anything a person should look at rather than a script guessing.

## Decisions that shaped it

### Check expiry every time a card is read

**The call.** There is no background job. Every time the app fetches a customer, it checks the expiry date first and marks the card expired if it has passed. On launch it sweeps every card once.

**Why.** An offline app on a counter PC has no reliable server clock or scheduler. Checking on read means the screen can never show a stale "Active" card, and there is nothing to break while the PC is off overnight.

### Accept the cards that already exist

**The call.** The app reads all three formats in use, `GC-00042`, `;200788?` and `200788`, at registration, in search and in navigation.

**Why.** Those cards were already in customers' wallets. Making the software read them was simpler for everyone than replacing them, so the app adapts to the counter, not the other way round.

### Warn, but do not block

**The call.** When a deduction would leave three games or fewer, an amber warning appears. It does not stop the deduction.

**Why.** The customer is standing there with tokens in hand. The warning is a prompt to offer a top-up, not a reason to hold up the queue.

### Top-ups never change the expiry date

**The call.** A top-up adds games to the balance and leaves the expiry date alone. Topping up an expired card first clears the old balance, then loads the new games and reactivates the card.

**Why.** That is how the centre's packages work. Putting the rule in the software means it is applied the same way every time, whoever is at the counter.

## What shipped

- **Customers:** register, search by card or mobile, edit, suspend and reactivate, with a full profile and history.
- **Tokens:** issue, top up and take back, each logged with the balance before and after.
- **Packages:** five packages with their own validity, one or two years.
- **Data:** CSV export of customers and transactions, and an import that skips duplicates and reports what it added.
- **Delivery:** a Windows installer, installed on the centre's PC, with staff trained at handover.

## Results

- **33 test cases** run and passed in the QA phase before the installer was built.
- **Every token movement auditable** from the day it went live, per customer.
- **A second product from the same base.** The architecture and the lessons from this build, from how numeric inputs behave to locking the product name before the first build, went straight into Mank GTMS.

## What I'd do next

V1 deliberately left out staff accounts and reporting. With real usage behind it, the next useful step is a simple daily summary for the owner, and per-staff logins so the history says who issued each token.
