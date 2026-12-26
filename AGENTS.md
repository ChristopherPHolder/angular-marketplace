# Learning more about Effect

This repository uses the Effect Typescript library.

Before writing any Effect code, first read `node_modules/effect/AGENTS.md`
**completely**, and follow the links in the file when required.

If you need to learn more about particular Effect apis and concepts that the
guide doesn't cover, search through the source code in `node_modules/effect/src`.

Afterwards run `npm run effect`, which checks Effect's own rules.

Only the server uses it: `libs/server`, `libs/sources` and
`apps/marketplace/src/server`. How we use it is in
[decision 33](docs/decisions/0033-effect.md). Code for the browser may import
types from it, and nothing else.
