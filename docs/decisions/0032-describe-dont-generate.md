# 32. Describe what differs, instead of generating it

Status: accepted. Replaces the generator in [29](0029-every-test-once.md), and goes further than [23](0023-nothing-twice.md).

## Context

Most libraries came from a generator. It wrote a component for every page of every domain, a card, row, label and picker for every kind of thing, and a repository, a source and fakes for each. They differed in names, texts and fields. We had 7,613 parts, and 2,632 pages alone were one of nine templates with other words in it.

A generator hides that. Nobody has to write a copy, so nobody minds. But people read them, search through them, compile them and download them. A better list page meant changing the template, generating 700 of them again and hoping that nobody had touched one by hand.

## Decision

- **What differs is data, what is the same is code that reads it.** Nothing in between.
- **A kind of thing is one description** (`describeKind`): fields, statuses, what to show first. The views, forms, tables, filters, stores and sources in `core/kinds` read it.
- **A page is an entry in the routes of its domain** (`pagesOf`): a list, the page of one thing, an overview, a form, a report. A page like no other is a component of its own.
- **A widget that is a shared one with other options is a preset**, in `registration/src/lib/presets.ts`.
- **All code is written by hand.** Scripts write only what computers read: project files, TypeScript paths, and which widgets, pages and actions an area has.
- **The plan says what nobody can read from the code**: what a domain is for, who may open it, what a market can switch off. Which parts exist is up to the folders.

Something gets a component of its own when it does something the shared one can't, and not because it might one day.

## Consequences

- 3,500 parts instead of 7,613, and 2,000 components instead of 16,900. What browsers can download shrank from 41 MB to 11 MB. The first page stayed as large as it was.
- A change to a shared view changes every kind of thing. Its tests matter more than before.
- Descriptions aren't checked as well as code: a field name in the options of a widget is just a text. Tests go through all presets, reports and descriptions and compare them with what exists.
- Shared pages look more alike than the generated ones did.
