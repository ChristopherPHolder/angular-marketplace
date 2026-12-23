import { Attempt } from './attempt';

describe(Attempt, () => {
  it('is busy until it is done', async () => {
    const attempt = new Attempt();

    const result = attempt.run(() => Promise.resolve());
    expect(attempt.isBusy()).toBe(true);

    await expect(result).resolves.toBe(true);
    expect(attempt.isBusy()).toBe(false);
    expect(attempt.problem()).toBeUndefined();
  });

  it('says what went wrong, until the next try works', async () => {
    const attempt = new Attempt('We couldn’t save it');

    await expect(attempt.run(() => Promise.reject(500))).resolves.toBe(false);
    expect(attempt.problem()).toBe('We couldn’t save it');

    await attempt.run(() => Promise.resolve());
    expect(attempt.problem()).toBeUndefined();
  });

  it('can say something else for each thing that goes wrong', async () => {
    const attempt = new Attempt((error) => `No: ${error}`);

    await attempt.run(() => Promise.reject('too late'));

    expect(attempt.problem()).toBe('No: too late');
  });

  it('explains when somebody else was quicker', async () => {
    const attempt = new Attempt();

    await attempt.run(() => Promise.reject({ status: 409 }));

    expect(attempt.problem()).toContain('Somebody changed this');
  });
});
