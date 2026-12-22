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
  HistorySeed,
  provideHistoryFakes,
} from '@marketplace/listing/history/testing';
import { OwnershipTimelineOptions } from '../ownership-timeline-options';
import { OwnershipTimelineSettings } from '../ownership-timeline-settings/ownership-timeline-settings';
import { OwnershipTimelineWidget } from '../ownership-timeline-widget/ownership-timeline-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    ownership: [
      '2017-04-12 | First owner | Bought new, used on weekends',
      '2020-09-03 | Second owner | Daily use in the city',
      '2023-06-21 | The seller | Hardly used, kept indoors',
    ],
  },
});

describe(OwnershipTimelineWidget, () => {
  it('has a point on the line for each, in the order of the seller', async () => {
    mountOwnershipTimeline({ design: 'timeline' });

    const points = await screen.findAllByRole('listitem');
    expect(points).toHaveLength(3);
    expect(points[2].textContent).toContain('The seller');
  });

  it('has a row for each, below one that names the columns', async () => {
    mountOwnershipTimeline({ design: 'table' });

    expect(await screen.findAllByRole('columnheader')).toHaveLength(3);
    expect(screen.getAllByRole('row')).toHaveLength(4);
  });

  it('disappears when there is nothing to show', async () => {
    mountOwnershipTimeline({
      seed: { listings: [{ ...listing, attributes: {} }] },
    });

    const words = await screen.findByText(
      'The seller hasn’t said who had it before',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOwnershipTimeline({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'The seller hasn’t said who had it before',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountOwnershipTimeline({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOwnershipTimeline({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['table', 'timeline'])(
    'says what matters as “%s”',
    async (design) => {
      mountOwnershipTimeline({ design });

      expect(
        (await screen.findAllByText('First owner')).length,
      ).toBeGreaterThan(0);
    },
  );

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

  function mountOwnershipTimeline({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HistorySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideHistoryFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OwnershipTimelineWidget);
    return repository;
  }

  function mountSettings(options: Partial<OwnershipTimelineOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<OwnershipTimelineOptions>) => void>();
    TestBed.createComponent(OwnershipTimelineSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
