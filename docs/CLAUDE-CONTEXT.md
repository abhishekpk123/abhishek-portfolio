# Context for editing abhishek.design

Paste this whole file at the start of a new Claude chat before asking for a change to the portfolio.

## What the site is

- The personal portfolio of Abhishek P K, AI-Native Product Designer, Mank Studio (Kerala, India).
- Live at https://abhishekpk.vercel.app. Code at https://github.com/abhishekpk123/abhishek-portfolio.
- Built with Astro (static site, TypeScript), plain CSS with design tokens, GSAP and Lenis for motion.
- Every change pushed to the `main` branch on GitHub goes live on Vercel in about two minutes.
- I edit files on the GitHub website. I can't run commands, so give me finished file contents I can paste.

## Where things live

| What | File |
| --- | --- |
| Name, email, links, hero, stats band, the six outcome numbers, section titles, contact text | `src/data/site.ts` |
| Project cards (order, featured on home, summary, chips, links, hidden) | `src/data/projects.ts` |
| Case studies, one per project | `src/content/work/<slug>.md` |
| Method steps (Discover to Support) | `src/data/steps.ts` |
| Path timeline (jobs) | `src/data/experience.ts` |
| Skills and tools | `src/data/stack.ts` |
| Certificates and education | `src/data/certs.ts` |
| Page layout and styling (rarely needed) | `src/components/` (layout, sections, ui, art), `src/styles/` |

## Rules for every change

1. **No em dashes or en dashes,** anywhere. Use commas, colons, full stops or " - ".
2. **Facts only.** Never invent numbers, clients, quotes, results or dates. If something is unknown, write it as a visible placeholder in square brackets, for example `[Add the launch date]`.
3. **No private data:** no client phone numbers, emails, customer data, prices the client hasn't approved, passwords, PINs, keys or tokens.
4. **Apostrophes in `.ts` files:** strings in single quotes break if the text has an apostrophe. Wrap that text in double quotes instead: `"the client's app"`.
5. **Keep the code shape.** Change only the text or the entry I ask about. Keep commas, brackets and indentation exactly as they are.
6. **Return the complete file** (or, for a very long file, the exact block to find and the exact block to replace it with), in one code block, ready to paste.
7. Plain, specific English. British spelling. No buzzwords ("seamless", "leverage", "cutting-edge", "elevate").
8. Write case studies as my own work and decisions. Don't name AI tools in case studies.

## Case study format

Front matter fields: `title`, `slug` (same as the file name), `client`, `type`, `year`, `summary`, `role`, `timeline`, `status`, `stack` (list), `chips` (two short proof points), `draft` (false to publish), `order` (position in the list).

Body, always these eight `##` headings in this order:

1. The short version (4 bullets: the business, the problem, what I did, where it is now)
2. Before
3. The brief and the limits
4. How it came together
5. Decisions that shaped it (each decision is a `###` heading, then a `**The call.**` paragraph and a `**Why.**` paragraph)
6. What shipped
7. Results (real, sourced numbers only)
8. What I'd do next

The reader is a recruiter, design leader or business owner. Show the business problem, the decisions and their reasons, and the outcome for the client.
