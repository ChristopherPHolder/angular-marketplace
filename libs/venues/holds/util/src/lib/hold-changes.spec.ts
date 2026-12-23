import { EMPTY_HALL } from '@marketplace/toolkit/hall-plan';
import { PLAN_TEMPLATES } from '@marketplace/venues/halls/util';
import {
  HoldFacts,
  addHold,
  changeHold,
  releaseHold,
  releasePlaces,
  soldPlaces,
} from './hold-changes';

const BANQUET =
  PLAN_TEMPLATES.find(({ id }) => id === 'banquet')?.plan ?? EMPTY_HALL;
const PRESS: HoldFacts = { name: 'Press', reason: 'press' };
const BAND: HoldFacts = { name: 'The band', reason: 'guests' };

describe(addHold, () => {
  it('keeps whole tables as one entry', () => {
    const seats = Array.from({ length: 8 }, (_, n) => `T1/${n + 1}`);

    const [hold] = addHold(BANQUET, [], PRESS, seats);

    expect(hold).toEqual({ ...PRESS, id: 'hold-1', places: ['T1'] });
  });

  it('takes places from whoever had them, and drops a hold without any', () => {
    const before = addHold(BANQUET, [], PRESS, ['T1']);

    const holds = addHold(BANQUET, before, BAND, ['T1']);

    expect(holds).toEqual([{ ...BAND, id: 'hold-2', places: ['T1'] }]);
  });
});

describe(releasePlaces, () => {
  it('gives back only what was chosen', () => {
    const before = addHold(BANQUET, [], PRESS, ['T1/1', 'T1/2', 'T2']);

    const [hold] = releasePlaces(BANQUET, before, ['T1/2', 'T2']);

    expect(hold.places).toEqual(['T1/1']);
  });
});

describe(changeHold, () => {
  it('can take away the end and the note', () => {
    const [before] = addHold(
      BANQUET,
      [],
      { ...PRESS, until: '2026-05-08T20:00:00Z', note: 'Ask on Friday' },
      ['T1'],
    );

    expect(changeHold([before], before.id, PRESS)).toEqual([
      { ...PRESS, id: before.id, places: ['T1'] },
    ]);
  });
});

describe(releaseHold, () => {
  it('leaves the others', () => {
    const holds = addHold(BANQUET, addHold(BANQUET, [], PRESS, ['T1']), BAND, [
      'T2',
    ]);

    expect(releaseHold(holds, 'hold-1').map(({ name }) => name)).toEqual([
      'The band',
    ]);
  });
});

describe(soldPlaces, () => {
  it('tells sold places from held ones', () => {
    const holds = addHold(BANQUET, [], PRESS, ['T1/1']);

    expect(soldPlaces(BANQUET, ['T1/1', 'T1/2'], holds)).toEqual(['T1/2']);
  });
});
