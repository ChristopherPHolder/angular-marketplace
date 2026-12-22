import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { linesIn } from '@marketplace/product/basics/util';
import { everybodyIn, growTree, repeatedIn } from './grow-tree';

const FIELD: AttributeDefinition = {
  name: 'ancestors',
  label: 'Ancestors',
  type: 'table',
  settings: {
    columns: [{ label: 'Name' }, { label: 'Parent of' }, { label: 'As' }],
  },
};
const grow = (...lines: readonly string[]) =>
  growTree(linesIn(lines, FIELD), 'Comet');

describe(growTree, () => {
  it('puts parents behind their child, whatever order they are written in', () => {
    const tree = grow(
      'Vega | Luna | Mother',
      'Luna | | Mother',
      'Rex | | Father',
    );

    expect(tree).toMatchObject({
      name: 'Comet',
      parents: [
        { name: 'Luna', role: 'Mother', parents: [{ name: 'Vega' }] },
        { name: 'Rex', generation: 1, parents: [] },
      ],
    });
  });

  it('comes to an end when somebody is their own parent', () => {
    const tree = grow('Luna | | Mother', 'Luna | Luna | Mother');

    expect(tree && everybodyIn(tree)).toHaveLength(9);
  });

  it('needs parents', () => {
    expect(grow()).toBeUndefined();
    expect(grow('Vega | Luna | Mother')).toBeUndefined();
  });
});

describe(repeatedIn, () => {
  it('finds who is on both sides', () => {
    const tree = grow(
      'Luna | | Mother',
      'Rex | | Father',
      'Vega | Luna | Mother',
      'Vega | Rex | Mother',
    );

    expect(tree && [...repeatedIn(tree)]).toEqual(['Vega']);
  });
});
