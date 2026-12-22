import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PageState } from '@marketplace/core/page-state/util';
import { provideWidget } from '@marketplace/core/widgets/util';
import {
  CHOSEN_QUANTITY,
  PRICE_PARTS,
} from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideFinanceFakes } from '@marketplace/services/finance/testing';
import { MonthlyCostWidget } from './monthly-cost-widget';

describe(MonthlyCostWidget, () => {
  it('starts with what is usual, and leads to the calculator with it', async () => {
    mountWidget({ price: 15_000 });

    const link = await screen.findByRole('link', { name: 'Compare banks' });

    expect(getMonthly()).toBe('€275.81');
    expect(link.getAttribute('href')).toBe(
      '/wheels/services/finance?price=15000&down=3000&months=48&listing=demo:7',
    );
  });

  it('works it out again when somebody pays it back sooner', async () => {
    mountWidget({ price: 15_000 });

    fireEvent.input(
      await screen.findByRole('slider', { name: 'You pay it back over' }),
      { target: { value: '12' } },
    );

    await expect.poll(getMonthly).toBe('€1,026.74');
  });

  it('counts what was added to the listing', async () => {
    mountWidget({ price: 6000 });
    await screen.findByRole('link', { name: 'Compare banks' });
    const page = TestBed.inject(PageState);

    page.set(CHOSEN_QUANTITY, 2);
    page.contribute(PRICE_PARTS, 'transport', () => ({
      label: 'Transport',
      amount: { amount: 3000, currency: 'EUR' },
      per: 'once',
    }));

    await expect.poll(getMonthly).toBe('€275.81');
  });

  it('is not there for something small', async () => {
    const element = mountWidget({ price: 80 });

    await expect.poll(() => element.hidden).toBe(true);
    expect(element.textContent?.trim()).toBe('');
  });

  const getMonthly = () =>
    screen.getByText(/^€/, { selector: 'strong' }).textContent;

  function mountWidget({ price }: { readonly price: number }): HTMLElement {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:7' } }),
        provideFinanceFakes({
          listings: [
            listingMother.build({
              id: 'demo:7',
              price: { amount: price, currency: 'EUR' },
            }),
          ],
        }),
        provideApiClientFake(),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    return TestBed.createComponent(MonthlyCostWidget).nativeElement;
  }
});
