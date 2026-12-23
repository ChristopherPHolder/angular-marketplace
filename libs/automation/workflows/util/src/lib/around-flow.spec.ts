import { aroundFlow, decideWith, hasUnpublished } from './around-flow';

const table = {
  inputs: [{ name: 'total', label: 'Total', type: 'money', min: 0 }],
  outputs: [{ name: 'box', label: 'Box', type: 'text' }],
  hit: 'first',
  rows: [
    { id: 'r1', when: { total: { from: 0, to: 100 } }, then: { box: 'Small' } },
  ],
};
const workflows = [
  publish('demo:1', 'flow'),
  publish('demo:2', 'approval'),
  publish('demo:3', 'table', table),
  { ...publish('demo:4', 'table', table), version: 0 },
  { ...publish('demo:5', 'approval'), status: 'archived' as const },
];

describe(aroundFlow, () => {
  it('knows what was published and is still there', () => {
    expect(aroundFlow(workflows, 'demo:9')).toEqual({
      id: 'demo:9',
      workflows: ['demo:1'],
      approvals: ['demo:2'],
      tables: { 'demo:3': [expect.objectContaining({ name: 'box' })] },
    });
  });
});

describe(decideWith, () => {
  it('asks the table that was published', () => {
    const decide = decideWith(workflows);

    expect(decide('demo:3', { total: 50 })).toEqual({ box: 'Small' });
    expect(decide('demo:3', { total: 500 })).toBeUndefined();
    expect(decide('demo:4', { total: 50 })).toBeUndefined();
  });
});

describe(hasUnpublished, () => {
  it('tells work that goes on from what runs', () => {
    const [, chain] = workflows;

    expect(hasUnpublished({ ...chain, definition: {} })).toBe(false);
    expect(hasUnpublished({ ...chain, definition: { levels: [] } })).toBe(true);
    expect(hasUnpublished({ ...chain, definition: {}, version: 0 })).toBe(
      false,
    );
  });

  it('doesn’t care where a step lies on the canvas', () => {
    const flowWith = (more: object) => ({
      steps: [{ id: 's1', type: 'trigger', uses: 'order.placed', ...more }],
      links: [],
    });
    const flow = publish('demo:1', 'flow', flowWith({ x: 0 }));

    expect(hasUnpublished({ ...flow, definition: flowWith({ x: 90 }) })).toBe(
      false,
    );
    expect(
      hasUnpublished({ ...flow, definition: flowWith({ name: 'Start' }) }),
    ).toBe(true);
  });
});

function publish(
  id: string,
  kind: 'flow' | 'approval' | 'table',
  definition: Readonly<Record<string, unknown>> = {},
) {
  return {
    id,
    kind,
    status: 'on' as const,
    version: 1,
    versions: [
      {
        number: 1,
        note: '',
        publishedById: 'demo:3',
        publishedByName: 'Noor Vale',
        publishedAt: '2026-03-09T12:00:00Z',
        definition,
      },
    ],
  };
}
