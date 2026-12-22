import { Line, Lines } from '@marketplace/product/basics/util';

export interface TreePerson {
  /** Unique in the tree, also for somebody who is in it twice. */
  readonly path: string;
  readonly name: string;
  /** Such as mother or father. */
  readonly role: string;
  readonly line?: Line;
  readonly generation: number;
  readonly parents: readonly TreePerson[];
}

/** More than anybody writes down, and an end for a circle nobody meant. */
const MOST_GENERATIONS = 8;

/**
 * Finds everybody's parents. Lines say whose parent somebody is, and nothing
 * for the parents of the listing itself: `Bella | Luna | Mother`.
 */
export function growTree(
  { columns, lines }: Lines,
  root: string,
): TreePerson | undefined {
  const [name, childOf, role] = columns;
  if (!childOf) return undefined;
  const parentsOf = (child: string, path: string, generation: number) =>
    generation > MOST_GENERATIONS
      ? []
      : lines
          .filter((line) => line[name.name] && line[childOf.name] === child)
          .map((line, index): TreePerson => {
            const here = `${path}/${index}`;
            return {
              path: here,
              name: line[name.name],
              role: role ? line[role.name] : '',
              line,
              generation,
              parents: parentsOf(line[name.name], here, generation + 1),
            };
          });
  const parents: readonly TreePerson[] = parentsOf('', '', 1);
  return parents.length
    ? { path: '', name: root, role: '', generation: 0, parents }
    : undefined;
}

/** Everybody in it, one generation after another. */
export function everybodyIn(tree: TreePerson): readonly TreePerson[] {
  return [tree, ...tree.parents.flatMap(everybodyIn)];
}

/** Who is an ancestor on more than one side, which breeders look for. */
export function repeatedIn(tree: TreePerson): ReadonlySet<string> {
  const names = everybodyIn(tree).map(({ name }) => name);
  return new Set(names.filter((name, at) => names.indexOf(name) !== at));
}
