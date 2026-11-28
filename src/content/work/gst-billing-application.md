---
title: GST Billing Application
slug: gst-billing-application
client: Funtus Kids
type: Desktop app / Billing
year: '2026'
summary: A counter billing app to replace PetPooja at the same Bengaluru playground. GST invoices and credit notes, a cash count at Day Close, and an encrypted backup every night that only the owner can open.
role: Product design and development, Mank Studio
timeline: 28 Oct to 27 Nov 2026
status: Delivered as v1.3.2. Goes live once the shop's CA signs off the tax rules
stack: ['Electron', 'React', 'TypeScript', 'SQLite']
chips: ['GST invoicing', 'Built on the GTMS base']
draft: false
order: 1
---

## The short version

- **The problem:** the playground billed at the counter in PetPooja, a restaurant billing system, and the accountant rebuilt the GST figures by hand every month.
- **What I did:** designed and built a billing app for that one counter, on the same PC and the same foundations as Mank GTMS, with GST rules, Day Close and backups built in from the first version.
- **Where it is now:** delivered as v1.3.2 on 27 November 2026, a month after the brief. Real bills start once the shop's CA confirms the tax rules.

## Before

Funtus Kids already ran Mank GTMS for play time. Money was a separate story: the counter billed in PetPooja, a billing system built for restaurants, and the monthly figures went to the shop's CA to turn into GST returns.

The owner wanted billing built around the shop's own packages (play time, memberships and birthday parties), GST figures the CA could use as they are, and the same nightly backups GTMS already had.

## The brief and the limits

The PRD set the bar in one sentence: the shop bills only in Funtus Billing, every bill is GST-correct and backed up the same day, and the CA gets his monthly figures without retyping anything. Around that:

- **A fast counter.** The target is a walk-in bill in three taps and under ten seconds, from the keyboard or by touch.
- **Tax that reconciles.** The monthly GST summary has to match the invoice register to the paisa.
- **One shop PC, next to GTMS.** Same machine, same Windows user, no clash between the two apps.
- **A path to the cloud later.** Version two moves to a server, so the business logic cannot be tied to the desktop.

## How it came together

I started from what was already proven at this shop. Mank GTMS had been live at the counter since 23 October, with a signed installer, an in-app updater and nightly backups that worked. Funtus Billing reuses that foundation instead of rebuilding it, so the first month went into billing itself.

The PRD and a numbered decision log came first, as with GTMS. The screens use shadcn/ui as the design system instead of a custom Figma library: the brief was about tax correctness and counter speed, and a proven component set let the design time go into the counter screen and the reports. Releases went to the client as they were ready, from the first build to v1.3.2 a month after the brief.

## Decisions that shaped it

### The screen never decides the money

**The call.** The counter screen sends only what staff picked: package ids, quantities and payment amounts. Prices, tax and totals are worked out by plain TypeScript code underneath, which has no desktop code in it and is unit-tested on its own.

**Why.** A bill that the interface can alter is a bill the CA cannot trust. Keeping the money logic separate also means the cloud version can reuse the same code behind web routes.

### Built for a shared counter

**The call.** The Admin decides what the counter login may do, from discounts to credit notes, and every action lands in an audit log. On top of that, the person taking the money picks their name from chips under the total before every bill, and that name prints on the receipt.

**Why.** The counter shares one login during a shift, so the login alone cannot say who billed. A name on every bill, one tap away, keeps the record honest without slowing the queue.

### Backups only the owner can open

**The call.** Every Day Close, every night at 10:45 PM and before every update, the app makes an encrypted backup and sends it to a private Telegram channel the client owns. The key is shown once, on paper, and never stored anywhere I can reach.

**Why.** Billing data is the record the business files taxes from. Off the PC every night protects it from a dead drive; a key nobody else holds protects it from everyone else, including us.

### The amount payable is the biggest thing on screen

**The call.** Item tiles and payment buttons are at least 48 px tall, the amount payable is the largest number on the counter screen, and everything has a keyboard path: F3 to search, F7 to save and print, F8 to hold a bill.

**Why.** Counter staff alternate between a mouse, a touch screen and a queue. The number they say out loud should be the one they find first.

## What shipped

- **Counter billing:** packages by category, split payments across cash, UPI, card and other, hold and resume, receipts on 58 mm or 80 mm thermal printers.
- **Corrections:** cancel with a reason before the day closes, credit notes for full or partial refunds after it.
- **Memberships and birthday bookings:** membership sales with child names and validity, and birthday parties with advances, part payments and a booking slip, each payment with its own tax invoice.
- **Day Close:** a cash count by notes and coins against the expected cash, then a printed slip, a backup and a daily Excel report to the owner's channel.
- **Reports:** sales and GST summaries for any range, exported to Excel or PDF for the CA.
- **Updates:** checked at start and every six hours, refused while a bill is open in the cart.

## Results

- **Brief to v1.3.2 in one month,** 28 October to 27 November 2026, on top of the GTMS foundation.
- **Every tax rule written down for the CA to confirm** before the first real bill: rounding, the CGST and SGST split, SAC and HSN codes, tax on advances and the place of supply. Go-live is the shop's call once those are signed off.

## What I'd do next

Import the shop's PetPooja history so the reports go back further than go-live, link a membership sale here to the recharge in GTMS, and then move the same core to a server for version two.
