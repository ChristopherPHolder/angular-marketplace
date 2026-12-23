import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  LabelsBadgesSeed,
  provideLabelsBadgesFakes,
} from '@marketplace/merchandising/labels-badges/testing';
import { ClickUpliftWidget } from '../click-uplift-widget/click-uplift-widget';

const listingsInTest = [
  listingMother.build({ id: 'demo:1', title: 'Linen chair', views: 310 }),
  listingMother.build({ id: 'demo:2', title: 'Clay pot', views: 205 }),
  listingMother.build({ id: 'demo:3', title: 'Bike rack', views: 144 }),
];

describe(ClickUpliftWidget, () => {
  it('says which was the highest', async () => {
    mountClickUplift();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('Linen chair');
  });

  it('has every number in its table', async () => {
    mountClickUplift();
    const table = within(await screen.findByRole('table', { name: 'Views' }));

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(4);
  });

  it('disappears when there is nothing to show', async () => {
    mountClickUplift({
      seed: { listings: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No numbers yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountClickUplift({ seed: { listings: [] } });

    const words = await screen.findByText('No numbers yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountClickUplift({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountClickUplift({
    seed = { listings: listingsInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: LabelsBadgesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLabelsBadgesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ClickUpliftWidget);
    return repository;
  }
});
