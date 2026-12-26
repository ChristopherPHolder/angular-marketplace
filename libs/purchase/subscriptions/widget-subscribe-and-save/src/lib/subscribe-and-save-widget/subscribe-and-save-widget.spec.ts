import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideSubscriptionsFakes } from '@marketplace/purchase/subscriptions/testing';
import { SubscribeAndSaveWidget } from '../subscribe-and-save-widget/subscribe-and-save-widget';

const listing = listingMother.build({
  id: 'demo:1',
  price: { amount: 900, currency: 'EUR' },
});

describe(SubscribeAndSaveWidget, () => {
  it('goes on with the one somebody takes', async () => {
    mountSubscribeAndSave();

    const links = await screen.findAllByRole('link', { name: 'Subscribe' });
    expect(links).toHaveLength(3);
    await expect
      .poll(() =>
        new URL(
          links[1].getAttribute('href') ?? '',
          'https://market.example',
        ).searchParams.get('plan'),
      )
      .toBe('Every month');
  });

  it('ticks off what is in which one', async () => {
    mountSubscribeAndSave({ design: 'table' });

    const row = await screen.findByRole('row', { name: /^Seven percent less/ });
    expect(
      [...row.querySelectorAll('ds-icon')].map(
        (icon) =>
          icon.getAttribute('aria-label') ??
          icon.querySelector('[aria-label]')?.getAttribute('aria-label'),
      ),
    ).toEqual(['No', 'Yes', 'No']);
  });

  it.each(['columns', 'table'])('says what matters as “%s”', async (design) => {
    mountSubscribeAndSave({ design });

    expect(
      (await screen.findAllByText('Every two weeks')).length,
    ).toBeGreaterThan(0);
  });

  function mountSubscribeAndSave({ ...placed }: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideSubscriptionsFakes({ listings: [listing] }),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(SubscribeAndSaveWidget);
  }
});
