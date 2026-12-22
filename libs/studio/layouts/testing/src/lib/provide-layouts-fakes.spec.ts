import { TestBed } from '@angular/core/testing';
import { LayoutsStore } from '@marketplace/studio/layouts/data-access';
import { provideLayoutsFakes } from './provide-layouts-fakes';

describe(provideLayoutsFakes, () => {
  it('has a page with widgets, and one without', async () => {
    TestBed.configureTestingModule({ providers: [provideLayoutsFakes()] });
    const store = TestBed.inject(LayoutsStore);

    await expect
      .poll(() => store.pages().map(({ widgets }) => widgets))
      .toEqual([0, 3]);
  });
});
