import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ENTITY_RULES } from '@marketplace/server/entities';

/** Still being changed by those who build their pages. */
const NOT_YET = ['article', 'form'];

/**
 * Visitors get these entities without their private fields. Whatever a reader
 * insists on can't be private: it would refuse the whole thing, and lists would
 * count what they don't show.
 */
describe('private fields', () => {
  const kinds = Object.entries(ENTITY_RULES).flatMap(
    ([kind, { privateFields = [] }]) =>
      privateFields.length && !NOT_YET.includes(kind)
        ? [{ kind, privateFields }]
        : [],
  );

  it.each(kinds)('can be missing from a $kind', ({ kind, privateFields }) => {
    const model = readFileSync(
      resolve(
        import.meta.dirname,
        `../../../../libs/entities/${kind}/model/src/lib/${kind}.ts`,
      ),
      'utf8',
    );

    const needed = privateFields.filter(
      (field) => !model.includes(`readonly ${field}?:`),
    );

    expect(needed).toEqual([]);
  });
});
