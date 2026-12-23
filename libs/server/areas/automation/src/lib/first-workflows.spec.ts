import {
  checkChain,
  isChainReady,
  readChain,
} from '@marketplace/automation/approvals/util';
import {
  checkTable,
  isTableReady,
  readTable,
} from '@marketplace/automation/decision-tables/util';
import {
  checkFlow,
  isFlowReady,
  readFlow,
} from '@marketplace/automation/workflows/util';
import { WORLD_WORKFLOWS } from '@marketplace/sources/made-up/world';

/** Nobody checked these in an editor, so it happens here. */
describe('the workflows a demo starts with', () => {
  it.each(ofKind('flow'))('can run: %s', (_, { id, definition }) => {
    const problems = checkFlow(readFlow(definition), {
      id,
      tables: Object.fromEntries(
        ofKind('table').map(([, table]) => [
          table.id,
          readTable(table.definition).outputs.map((one) => ({
            ...one,
            example: '',
          })),
        ]),
      ),
      approvals: ofKind('approval').map(([, chain]) => chain.id),
    });

    expect(problems.filter(({ level }) => level === 'error')).toEqual([]);
    expect(isFlowReady(problems)).toBe(true);
  });

  it.each(ofKind('approval'))(
    'asks somebody: %s',
    (_, { definition, version }) => {
      expect(isChainReady(checkChain(readChain(definition)))).toBe(version > 0);
    },
  );

  it.each(ofKind('table'))(
    'always has an answer: %s',
    (_, { definition, version }) => {
      expect(isTableReady(checkTable(readTable(definition)))).toBe(version > 0);
    },
  );
});

function ofKind(kind: string) {
  return WORLD_WORKFLOWS.filter((one) => one.kind === kind).map(
    (one) => [one.name, one] as const,
  );
}
