import { resource, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { keepShowing } from './keep-showing';

describe(keepShowing, () => {
  it('keeps the last page until the next one is here', async () => {
    const page = signal(1);
    const list = TestBed.runInInjectionContext(() =>
      keepShowing(
        resource({
          params: page,
          loader: async ({ params }) => {
            if (params === 3) throw new Error('Nothing there');
            return `page ${params}`;
          },
        }),
      ),
    );
    await expect.poll(() => list.value()).toBe('page 1');

    page.set(2);
    TestBed.tick();
    expect(list.value()).toBe('page 1');
    expect(list.isLoading()).toBe(true);
    await expect.poll(() => list.value()).toBe('page 2');

    page.set(3);
    await expect.poll(() => list.error()?.message).toBe('Nothing there');
  });
});
