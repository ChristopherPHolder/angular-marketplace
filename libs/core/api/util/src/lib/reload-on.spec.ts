import { ApplicationRef, resource, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { reloadOn } from './reload-on';

describe(reloadOn, () => {
  it('loads again when something changed, with the old list in sight', async () => {
    const { list, version, answer } = openList();
    answer(['Lantern']);
    await expect.poll(() => list.value()).toEqual(['Lantern']);

    version.set(1);
    await expect.poll(() => list.status()).toBe('reloading');
    expect(list.value()).toEqual(['Lantern']);

    answer(['Lantern', 'Compass']);
    await expect.poll(() => list.value()).toEqual(['Lantern', 'Compass']);
  });

  it('loads again after an answer that was on its way when something changed', async () => {
    const { list, version, answer } = openList();
    TestBed.tick();
    expect(list.status()).toBe('loading');

    version.set(1);
    TestBed.tick();
    await answer(['Lantern']);
    await answer(['Lantern', 'Compass']);

    await expect.poll(() => list.value()).toEqual(['Lantern', 'Compass']);
  });

  it('loads only once at the start', async () => {
    const { list, answer, countAsked } = openList();
    answer(['Lantern']);
    await expect.poll(() => list.hasValue()).toBe(true);
    await TestBed.inject(ApplicationRef).whenStable();

    expect(countAsked()).toBe(1);
  });

  function openList() {
    const version = signal(0);
    const waiting: ((names: readonly string[]) => void)[] = [];
    let asked = 0;
    const list = TestBed.runInInjectionContext(() =>
      reloadOn(
        resource({
          loader: () => {
            asked++;
            return new Promise<readonly string[]>((resolve) =>
              waiting.push(resolve),
            );
          },
        }),
        version,
      ),
    );
    return {
      list,
      version,
      countAsked: () => asked,
      /** The oldest question that has no answer yet. */
      answer: async (names: readonly string[]) => {
        await expect.poll(() => waiting.length).toBeGreaterThan(0);
        waiting.shift()?.(names);
      },
    };
  }
});
