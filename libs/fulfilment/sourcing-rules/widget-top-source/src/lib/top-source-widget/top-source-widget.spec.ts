import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  StoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';
import {
  SourcingRulesSeed,
  provideSourcingRulesFakes,
} from '@marketplace/fulfilment/sourcing-rules/testing';
import { TopSourceWidget } from '../top-source-widget/top-source-widget';

const storesInTest = [
  storeMother.build({ id: 'demo:1', name: 'North hall', area: 4200 }),
  storeMother.build({ id: 'demo:2', name: 'City depot', area: 1800 }),
  storeMother.build({ id: 'demo:3', name: 'Corner shop', area: 240 }),
];

describe(TopSourceWidget, () => {
  it('starts with the largest', async () => {
    mountTopSource();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('North hall');
  });

  it('disappears when there is nothing to show', async () => {
    mountTopSource({ seed: { stores: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No places yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTopSource({ seed: { stores: [] } });

    const words = await screen.findByText('No places yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTopSource({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountTopSource({
    seed = { stores: storesInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SourcingRulesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSourcingRulesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(StoreRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TopSourceWidget);
    return repository;
  }
});
