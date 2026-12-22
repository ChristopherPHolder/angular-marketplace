import { TestBed } from '@angular/core/testing';
import { quoteMother } from '@marketplace/entities/quote/testing';
import { OverviewStore } from '@marketplace/services/overview/data-access';
import { CUSTOMER, provideOverviewFakes } from './provide-overview-fakes';

describe(provideOverviewFakes, () => {
  it('shows the one who is signed in what the test gave them', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideOverviewFakes({
          offers: [quoteMother.build({ id: 'demo:9', customerId: CUSTOMER })],
        }),
      ],
    });

    const offers = TestBed.runInInjectionContext(() =>
      TestBed.inject(OverviewStore).offers(),
    );

    await expect
      .poll(() => offers.value()?.items.map(({ id }) => id))
      .toEqual(['demo:9']);
  });
});
