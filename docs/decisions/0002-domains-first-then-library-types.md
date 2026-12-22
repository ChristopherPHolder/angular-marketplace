# 2. Split by domain first, then by library type

Status: accepted

## Context

There are two ways to cut a large app:

- **In layers**, by technical role: all pages together, all UI together, all data access together. Nx's Juri Strumpflohner calls this the simplest and most widespread approach, and notes that Italians call it "pizza-box architecture". One feature then touches every layer.
- **In slices**, by business domain: everything about boats together. He recommends this one, with a thin app on top.

## Decision

Slices first, layers inside each slice: `libs/<domain>/<type>`. Every library is tagged with both, and `nx lint` checks each import against both.

## Consequences

- A change to boats stays in `libs/boats`, and rebuilds only the libraries that depend on it.
- A domain can be given to a team as one folder.
- There are more libraries than either cut alone would give.

Signs that a boundary is in the wrong place, from the same article: libraries that keep changing together, circular dependencies, unclear ownership and too much shared code.

## Sources

- [Architecting Angular applications](https://nx.dev/blog/architecting-angular-applications), Juri Strumpflohner, Nx
- [Nx: dependency rules](https://nx.dev/docs/kb/project-dependency-rules.md)
- [Nx: tags in more than one dimension](https://nx.dev/docs/guides/enforce-module-boundaries/tag-multiple-dimensions)
- [Angular style guide](https://angular.dev/style-guide), which also says to organize by feature area, not by code type
