import { TestBed } from '@angular/core/testing';
import { RentalStore } from '@marketplace/services/rentals/data-access';
import { provideRentalFakes } from './provide-rental-fakes';

describe(provideRentalFakes, () => {
  it('starts with a rental nobody signed for', async () => {
    TestBed.configureTestingModule({ providers: [provideRentalFakes()] });

    const [booking, handover] = TestBed.runInInjectionContext(() => {
      const store = TestBed.inject(RentalStore);
      return [store.booking(() => 'demo:3'), store.handover(() => 'demo:3')];
    });

    await expect.poll(() => booking.value()).toMatchObject({ kind: 'stay' });
    await expect.poll(() => handover.value()).toEqual({});
  });
});
