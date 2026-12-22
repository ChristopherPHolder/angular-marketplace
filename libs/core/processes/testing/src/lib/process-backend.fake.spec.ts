import { ProcessBackendFake } from './process-backend.fake';
import { processRunMother } from './process.mother';

describe(ProcessBackendFake, () => {
  it('moves on, until somebody else is first', async () => {
    const backend = new ProcessBackendFake();
    const requested = processRunMother.through('seller', 'requested');

    const accepted = await backend.move(requested, 'accept');

    expect(accepted.history.map(({ state }) => state)).toEqual([
      'requested',
      'accepted',
    ]);
    backend.letSomebodyElseBeFirst();
    await expect(backend.move(accepted, 'pay')).rejects.toThrow('first');
  });
});
