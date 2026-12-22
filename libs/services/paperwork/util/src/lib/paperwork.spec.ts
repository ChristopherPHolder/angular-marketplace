import { paperworkJob } from './paperwork';

describe(paperworkJob, () => {
  it('finds the one an address names', () => {
    expect(paperworkJob('abroad')).toMatchObject({ price: 149, days: 10 });
  });

  it.each([undefined, 'magic'])('starts with the usual one for %s', (id) => {
    expect(paperworkJob(id).name).toBe('Change the owner');
  });
});
