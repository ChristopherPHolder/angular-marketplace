# 7. Follow the Angular style guide, and give agents the same rules

Status: accepted

## Context

People and coding agents both write code here. They need one set of conventions.

## Decision

The [Angular style guide](https://angular.dev/style-guide) applies as written. The parts that come up most:

- One concept per file, named after what it holds: `boat-card.ts` exports `BoatCard`. No `utils.ts` or `helpers.ts`.
- Tests sit beside the code they test.
- `inject()` instead of constructor parameters.
- `protected` for members only the template uses, `readonly` for inputs, outputs and queries.
- Handlers are named for what they do, not for the event.
- `[class]` and `[style]` instead of `ngClass` and `ngStyle`.

Agents get the same conventions from two skills in `.claude/skills`, pinned in `skills-lock.json`: `angular-developer` from the Angular team and `angular-testing` from Marmicode.

## Sources

- [Angular style guide](https://angular.dev/style-guide)
- [Angular: agent skills](https://angular.dev/ai/agent-skills) and [angular/skills](https://github.com/angular/skills)
