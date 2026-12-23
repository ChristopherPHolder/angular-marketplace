import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import {
  RepairabilitySeed,
  provideRepairabilityFakes,
} from '@marketplace/sustainability/repairability/testing';
import { PartsAvailableWidget } from '../parts-available-widget/parts-available-widget';

describe(PartsAvailableWidget, () => {
  it('shows no more than the market wants', async () => {
    mountPartsAvailable({ options: { count: 2 } });

    await screen.findAllByText(itemMother.list(1)[0].name);
    expect(screen.queryByText(itemMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountPartsAvailable({ label: 'In a tab' });

    await screen.findAllByText(itemMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Parts to be had' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountPartsAvailable({
      seed: { items: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No parts are listed');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPartsAvailable({ seed: { items: [] } });

    const words = await screen.findByText('No parts are listed');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPartsAvailable({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPartsAvailable();

    expect(
      (await screen.findAllByText(itemMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountPartsAvailable({
    seed = { items: itemMother.list(4, { status: 'approved' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RepairabilitySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRepairabilityFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PartsAvailableWidget);
    return repository;
  }
});
