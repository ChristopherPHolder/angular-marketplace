import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  SubscriptionsSeed,
  provideSubscriptionsFakes,
} from '@marketplace/purchase/subscriptions/testing';
import { SubscribeAndSaveOptions } from '../subscribe-and-save-options';
import { SubscribeAndSaveSettings } from '../subscribe-and-save-settings/subscribe-and-save-settings';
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

  it('needs a page that is about one', async () => {
    mountSubscribeAndSave({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSubscribeAndSave({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['columns', 'table'])('says what matters as “%s”', async (design) => {
    mountSubscribeAndSave({ design });

    expect(
      (await screen.findAllByText('Every two weeks')).length,
    ).toBeGreaterThan(0);
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountSubscribeAndSave({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SubscriptionsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideSubscriptionsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SubscribeAndSaveWidget);
    return repository;
  }

  function mountSettings(options: Partial<SubscribeAndSaveOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<SubscribeAndSaveOptions>) => void>();
    TestBed.createComponent(SubscribeAndSaveSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
