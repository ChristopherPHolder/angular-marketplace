import { readExperiment } from './read-experiment';
import { experimentWords, selectExperiments } from './select-experiments';
import type { Experiment } from './experiment';

const experiment: Experiment = {
  id: 'demo:1',
  status: 'draft',
  name: 'Bigger pictures',
  hypothesis: 'More people open a listing.',
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  measure: 'Orders per visit',
  share: 5,
};

describe(readExperiment, () => {
  it('reads what we send, and nothing else', () => {
    expect(readExperiment({ ...experiment, surprise: true })).toEqual(
      experiment,
    );
  });

  it('refuses it without name', () => {
    expect(readExperiment({ ...experiment, name: undefined })).toBeUndefined();
    expect(
      readExperiment({ ...experiment, status: 'made-up' }),
    ).toBeUndefined();
    expect(readExperiment('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readExperiment({ ...experiment, lift: Symbol() })).toEqual(
      experiment,
    );
  });
});

describe(selectExperiments, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...experiment, id: `demo:${id}` }));
    const all = [experiment, ...others];

    expect(experimentWords(experiment)).toContain('Bigger pictures');
    expect(
      selectExperiments(all, { text: 'bigger', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectExperiments(all, { filters: { id: 'demo:3' } }).items).toEqual(
      [others[1]],
    );
    expect(selectExperiments(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
