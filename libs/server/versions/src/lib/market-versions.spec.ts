// @vitest-environment node
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { MarketVersions } from './market-versions';

const MONDAY = '2026-05-04T09:00:00.000Z';
const TUESDAY = '2026-05-05T09:00:00.000Z';

const start = mergeConfiguration({
  market: 'sneakers',
  name: 'Sneakers',
  modules: ['purchase/bag'],
});

/** A market whose clock a test can turn, and whose bag needs a checkout. */
function setup() {
  let now = Date.parse(MONDAY);
  const versions = new MarketVersions(
    start,
    (chosen) =>
      chosen.includes('purchase/bag')
        ? [...new Set([...chosen, 'purchase/checkout'])]
        : chosen,
    () => now,
  );
  return { versions, wait: (until: string) => (now = Date.parse(until)) };
}

describe(MarketVersions, () => {
  it('switches on what the chosen modules need, now and in later versions', () => {
    const { versions } = setup();
    expect(versions.published.modules).toEqual([
      'purchase/bag',
      'purchase/checkout',
    ]);

    const { revision } = versions.save(
      1,
      { modules: ['purchase/bag', 'listing/reviews'] },
      'Elif',
    );
    versions.publish(revision, undefined, 'Elif');

    expect(versions.published.modules).toContain('purchase/checkout');
  });

  it('shows a planned version from its moment on, and keeps what was drafted since', () => {
    const { versions, wait } = setup();
    const first = versions.save(1, { name: 'Sneakers & Co' }, 'Elif');
    versions.schedule(first.revision, TUESDAY, 'New name', 'Elif');
    versions.save(first.revision, { currency: 'CHF' }, 'Finn');
    expect(versions.published.name).toBe('Sneakers');

    wait(TUESDAY);

    expect(versions.published).toMatchObject({
      name: 'Sneakers & Co',
      currency: start.currency,
    });
    expect(versions.versions[0]).toMatchObject({
      number: 2,
      publishedAt: TUESDAY,
      note: 'New name',
      sections: ['name'],
    });
    expect(versions.draft.changes).toEqual({ currency: 'CHF' });
    expect(versions.plan).toBeUndefined();
  });

  it("doesn't let two people undo each other's work", () => {
    const { versions } = setup();
    versions.save(1, { name: 'One' }, 'Elif');

    expect(() => versions.save(1, { name: 'Two' }, 'Finn')).toThrow(
      'Somebody changed this in the meantime',
    );
    expect(versions.draft.changes).toEqual({ name: 'One' });
  });

  it('publishes nothing that people could not read', () => {
    const { versions } = setup();
    const { revision, problems } = versions.save(
      1,
      { theme: { 'color-text': '#eeeeee', 'color-background': '#ffffff' } },
      'Elif',
    );

    expect(problems[0]).toMatchObject({ section: 'theme' });
    expect(() => versions.publish(revision, undefined, 'Elif')).toThrow();
  });
});
