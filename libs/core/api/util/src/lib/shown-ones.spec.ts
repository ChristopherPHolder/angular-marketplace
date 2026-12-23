import {
  ApplicationRef,
  Injector,
  resource,
  runInInjectionContext,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ShownOnes } from './shown-ones';

interface Hall {
  readonly id: string;
  readonly name: string;
}

describe(ShownOnes, () => {
  it('shows a change wherever the same one is shown', async () => {
    const { shown, show } = createShown();
    const [first, second] = [await show('a'), await show('b')];

    shown.replace({ id: 'a', name: 'After' });

    expect(first.value()?.name).toBe('After');
    expect(second.value()?.name).toBe('Before');
  });

  it('leaves alone what couldn’t be loaded', async () => {
    const { shown, show } = createShown();
    const one = await show('a', () => Promise.reject(new Error('Gone')));

    shown.replace({ id: 'a', name: 'After' });

    expect(one.hasValue()).toBe(false);
  });

  it('forgets it with whoever showed it', async () => {
    const { shown, show, leave } = createShown();
    const one = await show('a');

    leave();
    shown.replace({ id: 'a', name: 'After' });

    expect(one.value()?.name).not.toBe('After');
  });

  function createShown() {
    const shown = new ShownOnes<Hall>();
    const page = Injector.create({
      providers: [],
      parent: TestBed.inject(Injector),
    });
    return {
      shown,
      leave: () => page.destroy(),
      show: async (
        id: string,
        loader = async (): Promise<Hall> => ({ id, name: 'Before' }),
      ) => {
        const one = TestBed.runInInjectionContext(() =>
          resource({ loader, injector: page }),
        );
        const added = runInInjectionContext(page, () => shown.add(one));
        await TestBed.inject(ApplicationRef).whenStable();
        return added;
      },
    };
  }
});
