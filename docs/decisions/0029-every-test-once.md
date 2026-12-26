# 29. Every test once

Status: accepted. Adds to [6](0006-testing.md). [32](0032-describe-dont-generate.md) replaced the generator, so most tests of generated code went with the copies they tested.

## Context

We had 8,218 test files with 33,487 tests. The generator wrote 28,060 of them. Without names and texts, only 854 of those were different. "Can be tried again when it fails" was there 1,602 times.

Such a copy finds a mistake in the generator, and then all copies find it. The first one is enough. Each still costs the same: a test file gets a DOM and an Angular of its own, which takes longer than most of the tests in it.

## Decision

- **What many things share is tested once, where it is written.** Whoever uses it tests only what they add.
- **Who may see a domain is one test for all of them:** [`who-may-see.spec.ts`](../../apps/marketplace/src/app/who-may-see.spec.ts) compares what the routes of each domain ask for with the plan. It names the domain that forgets its permission.
- **No tests of test helpers and made-up data.** The tests that use a fake notice when it is wrong.
- **No tests that only look whether some text appears**, when another one looks at the same thing anyway. Drawing a widget in each of its designs stays one, because nothing else opens them.
- **The same goes for handwritten code.** Every layout has a template of its own, but [`layouts.spec.ts`](../../apps/marketplace/src/app/layouts.spec.ts) checks all of them. A widget in a `core-widget-frame` doesn't test the frame.
- **No tool asks for tests.** `npm run libraries -- --check` used to fail for a folder without any, which gave us tests for the sake of the folder.

## What we no longer notice

- An address without a page behind it, or a domain that stays when a market switches it off, when that is only so in one domain. TypeScript still finds a page that doesn't exist.
