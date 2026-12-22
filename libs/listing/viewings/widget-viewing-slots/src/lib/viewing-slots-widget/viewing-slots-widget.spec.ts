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
  ViewingsSeed,
  provideViewingsFakes,
} from '@marketplace/listing/viewings/testing';
import { ViewingSlotsOptions } from '../viewing-slots-options';
import { ViewingSlotsSettings } from '../viewing-slots-settings/viewing-slots-settings';
import { ViewingSlotsWidget } from '../viewing-slots-widget/viewing-slots-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'viewing-times': [
      '2026-03-14 | 10:00; 10:30; 11:00',
      '2026-03-16 | 17:00; 17:45; 18:30; 19:15',
      '2026-03-17 | 08:30; 12:15',
      '2026-03-21 | 10:00; 14:00; 15:30',
    ],
  },
});

describe(ViewingSlotsWidget, () => {
  it('goes on with the time somebody takes', async () => {
    mountViewingSlots();
    const time = (await screen.findAllByRole('button', { name: '17:00' }))[0];

    await userEvent.click(time);

    expect(await screen.findByRole('status')).toBeInstanceOf(HTMLElement);
    expect(time.getAttribute('aria-pressed')).toBe('true');
    await expect
      .poll(() =>
        screen
          .getByRole('link', { name: 'Book this viewing' })
          .getAttribute('href'),
      )
      .toContain('/wheels/listing/viewings/book-a-viewing?');
  });

  it('has a column for each day', async () => {
    mountViewingSlots();

    const days = await screen.findAllByRole('listitem');
    expect(days).toHaveLength(4);
    expect(days[0].querySelectorAll('button')).toHaveLength(3);
  });

  it('disappears when there is nothing to show', async () => {
    mountViewingSlots({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText(
      'There are no viewings at the moment. Write to the seller for one',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountViewingSlots({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'There are no viewings at the moment. Write to the seller for one',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountViewingSlots({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountViewingSlots({ refusal: 503 });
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

  function mountViewingSlots({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ViewingsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideViewingsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ViewingSlotsWidget);
    return repository;
  }

  function mountSettings(options: Partial<ViewingSlotsOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<ViewingSlotsOptions>) => void>();
    TestBed.createComponent(ViewingSlotsSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
