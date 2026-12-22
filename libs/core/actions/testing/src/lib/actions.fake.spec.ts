import { TestBed } from '@angular/core/testing';
import { Actions } from '@marketplace/core/actions/util';
import { ActionsFake, provideActionsFake } from './actions.fake';

describe(ActionsFake, () => {
  it('remembers what ran, except what is unavailable', async () => {
    TestBed.configureTestingModule({ providers: [provideActionsFake()] });
    const actions = TestBed.inject(Actions);
    const fake = TestBed.inject(ActionsFake);
    fake.setUnavailable('offers.send');

    await actions.run({ name: 'bag.add', params: { listing: 'demo:1' } });
    await actions.run({ name: 'offers.send' });

    expect(actions.isAvailable('offers.send')).toBe(false);
    expect(fake.ran()).toEqual([
      { name: 'bag.add', params: { listing: 'demo:1' } },
    ]);
  });
});
