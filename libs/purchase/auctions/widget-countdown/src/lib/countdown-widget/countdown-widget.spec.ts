import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  AuctionsSeed,
  provideAuctionsFakes,
} from '@marketplace/purchase/auctions/testing';
import { CountdownOptions } from '../countdown-options';
import { CountdownSettings } from '../countdown-settings/countdown-settings';
import { CountdownWidget } from '../countdown-widget/countdown-widget';

const listing = listingMother.build({
  id: 'demo:1',
  title: 'Wall clock',
  status: 'live',
  saleMode: 'auction',
  endsAt: new Date(Date.now() + 3 * 86_400_000 + 60_000).toISOString(),
});

describe(CountdownWidget, () => {
  it('says how long it lasts', async () => {
    mountCountdown();

    expect(
      await screen.findByRole('timer', { name: '3 days and 0 hours left' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('stops at nothing', async () => {
    mountCountdown({
      seed: { listings: [{ ...listing, endsAt: '2020-01-05T00:00:00Z' }] },
    });

    expect(
      await screen.findByRole('timer', { name: '0 hours and 0 minutes left' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByText(/^Ended on/)).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountCountdown({ seed: { listings: [{ ...listing, endsAt: undefined }] } });

    const words = await screen.findByText('This one has no end');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCountdown({
      seed: { listings: [{ ...listing, endsAt: undefined }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('This one has no end');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountCountdown({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCountdown({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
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

  function mountCountdown({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AuctionsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideAuctionsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CountdownWidget);
    return repository;
  }

  function mountSettings(options: Partial<CountdownOptions>) {
    const optionsChange = vi.fn<(options: Partial<CountdownOptions>) => void>();
    TestBed.createComponent(CountdownSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
