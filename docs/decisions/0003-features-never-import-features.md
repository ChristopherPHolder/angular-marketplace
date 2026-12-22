# 3. Features never import features

Status: accepted

## Context

Nx's sources disagree. The architecture article lets a feature import another feature; the guide on tagging in several dimensions doesn't.

## Decision

The strict version. Features meet through routes. A `feature-shell` library in each domain lists that domain's routes and lazy-loads its features. `shell` is our addition to Nx's four types.

## Consequences

- Every feature can be lazy-loaded, and editing one never rebuilds another.
- Anything two features share has to move down into `ui`, `data-access` or `util`.

## Sources

- [Architecting Angular applications](https://nx.dev/blog/architecting-angular-applications)
- [Nx: tags in more than one dimension](https://nx.dev/docs/guides/enforce-module-boundaries/tag-multiple-dimensions)
