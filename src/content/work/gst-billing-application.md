---
title: GST Billing Application
slug: gst-billing-application
client: Funtus Kids
type: Desktop app / Billing
year: '2026'
summary: A counter billing app for a kids' play area, replacing restaurant billing software. GST invoices and credit notes, birthday bookings with advances, a cash count at Day Close and an encrypted backup every night.
role: Product design and build, Mank Studio
timeline: 28 Oct to 26 Nov 2026, v1.0 to v1.3.2
status: v1.3.2 ready. Goes live once the shop's CA confirms the tax rules
stack: ['Electron', 'React', 'TypeScript', 'SQLite']
chips: ['0 tax mismatches in testing', '460 unit tests']
draft: false
order: 1
---

## The short version

- **The business:** the same play area that runs Mank GTMS sells play packages, memberships and birthday parties over one counter. Every rupee of that is billed there.
- **The problem:** the counter billed in software made for restaurants. The shop wanted billing built around its own packages, with GST figures its chartered accountant can use as they are.
- **What I did:** designed and built a billing app for that counter, on the same PC as GTMS, with GST rules, Day Close, reports and backups in the first version.
- **Where it is now:** v1.3.2, after eight releases in four days of client trial. Real bills start once the shop's CA confirms the tax rules.

## Before

Funtus Kids already ran Mank GTMS for play time. Money was separate: the counter billed in a restaurant billing product, and the monthly figures went to the shop's CA for the GST returns. A restaurant system knows tables and dishes. It does not know a two-hour play pass, a membership with a child's name on it, or a birthday party paid in instalments.

## The brief and the limits

The requirements set the bar in one sentence: the shop bills only in this app, every bill is GST-correct and backed up the same day, and the CA gets the monthly figures without retyping anything. Around that:

- **A fast counter.** The target is a walk-in bill in three taps and under ten seconds, from the keyboard or by touch.
- **Tax that reconciles.** The monthly GST summary has to match the invoice register to the paisa.
- **One shop PC, next to GTMS.** Same machine, separate data, no clash between the two apps.
- **Ready for the cloud later.** The business logic cannot be tied to the desktop.

## How it came together

I started from what was already proven at this shop. GTMS had been live at the counter since 23 October with an in-app updater, nightly backups and release rules that worked. The billing app reuses those foundations and has its own design and its own sign-in, so the month went into billing itself.

The work ran in gated phases, each one tested before the next started: foundations, the money core, the counter, admin, reports and Day Close, backup, then testing and hardening. On 22 November the client set a deadline of 27 November, and v1.0 shipped on 23 November.

The trial that followed was the most useful week of the project. The client's feedback went straight into releases the same week: choosing who billed on every bill, a card number field, a counter layout closer to the screen staff already knew, and a daily Excel report. That is eight releases, v1.0 to v1.3.2, between 23 and 26 November.

## Decisions that shaped it

### The screen never decides the money

**The call.** The counter screen sends only what staff picked: packages, quantities and payment amounts. Prices, tax and totals are worked out underneath by separate, unit-tested code with no screen code in it.

**Why.** A bill the interface can alter is a bill the CA cannot trust. Keeping the money logic on its own also means the cloud version can reuse it as it is.

### A name on every bill

**The call.** The person taking the money taps their name under the total before every bill, and that name prints on the receipt. The admin decides what the counter may do, from discounts to credit notes, and every action lands in an audit log.

**Why.** The counter shares one sign-in during a shift, so the sign-in alone cannot say who billed. One tap per bill keeps the record honest without slowing the queue, and the owner can see who sold what.

### The amount payable is the biggest thing on screen

**The call.** Item tiles and payment buttons are at least 48 px tall, the amount payable is the largest number on the counter screen, and everything has a keyboard path: F3 to search, F7 to save and print, F8 to hold a bill.

**Why.** Counter staff switch between a mouse, a touch screen and a queue. The number they say out loud should be the one they find first.

### Backups only the owner can open

**The call.** At every Day Close, every night and before every update, the app makes an encrypted backup and sends it off the PC. The key is shown once, at setup, for the owner to keep.

**Why.** Billing data is what the business files its taxes from. A copy off the PC every night protects it from a dead drive; a key only the owner holds protects it from everyone else.

## What shipped

- **Counter billing:** packages by category, split payments across cash, UPI and card, hold and resume, receipts on 58 mm or 80 mm thermal printers.
- **Birthday bookings and memberships:** parties with advances and part payments and a booking slip, membership sales with child names and validity, each payment with its own tax invoice.
- **Corrections done properly:** cancel with a reason before the day closes, credit notes for full or partial refunds after it.
- **Day Close:** a cash count by notes and coins against the expected cash, a printed slip, a backup and a daily Excel report for the owner.
- **Reports:** sales and GST summaries for any period, exported to Excel or PDF for the CA.
- **Updates:** checked at start and every six hours, and never while a bill is open.

## Results

All figures are from testing on test data. The app is not yet billing at the shop.

- **0 disagreements** when 205 million line amounts were checked against an independent tax calculation.
- **62 ms** for the slowest bill save with three years of bills loaded (165,011 of them), against a target of one second. The slowest report or export took 1.4 seconds, against a target of three.
- **460 unit tests** and an 84-step release check, all passing on v1.3.2.
- **Eight releases in four days,** v1.0 to v1.3.2, with the client's trial feedback shipped in the v1.3 releases.

## What I'd do next

Go live once the CA signs off the tax rules, then import the shop's old sales history so reports reach back before go-live. After that, link a membership sold here to the hours it adds in GTMS, so staff enter it once.
