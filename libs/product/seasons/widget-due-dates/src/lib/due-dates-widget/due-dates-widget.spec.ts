import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  SeasonsSeed,
  provideSeasonsFakes,
} from '@marketplace/product/seasons/testing';
import { DueDatesWidget } from '../due-dates-widget/due-dates-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'due-dates': [
      '2026-05-01 | Yearly check | Book two weeks ahead',
      '2026-09-30 | Renew the registration | Online or at the office',
      '2027-02-15 | Warranty ends | Report faults before',
    ],
  },
});

describe(DueDatesWidget, () => {
  it('has a point on the line for each, in the order of the seller', async () => {
    mountDueDates();

    const points = await screen.findAllByRole('listitem');
    expect(points).toHaveLength(3);
    expect(points[2].textContent).toContain('Warranty ends');
  });

  it('disappears when there is nothing to show', async () => {
    mountDueDates({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText('Nothing is due');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDueDates({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('Nothing is due');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountDueDates({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDueDates({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountDueDates();

    expect((await screen.findAllByText('Yearly check')).length).toBeGreaterThan(
      0,
    );
  });

  function mountDueDates({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SeasonsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideSeasonsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DueDatesWidget);
    return repository;
  }
});
