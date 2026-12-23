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
  DrawingsSeed,
  provideDrawingsFakes,
} from '@marketplace/product/drawings/testing';
import { FloorPlanWidget } from '../floor-plan-widget/floor-plan-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    rooms: [
      'Living room | 30 | 40 | 24 m², windows to the south',
      'Kitchen | 70 | 30 | 9 m², open to the living room',
      'Bedroom | 35 | 75 | 14 m², quiet side',
      'Bath | 75 | 70 | 5 m², with a window',
    ],
  },
});

describe(FloorPlanWidget, () => {
  it('explains every number', async () => {
    mountFloorPlan();

    const parts = await screen.findAllByRole('listitem');
    expect(parts).toHaveLength(4);
    expect(parts[1].textContent).toContain('9 m², open to the living room');
  });

  it('has a pin for every number, where it belongs', async () => {
    mountFloorPlan();

    const pin = await screen.findByText('2', { selector: '.pin' });
    expect(pin.style.insetInlineStart).toBe('70%');
    expect(pin.style.insetBlockStart).toBe('30%');
  });

  it('disappears when there is nothing to show', async () => {
    mountFloorPlan({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText('There is no floor plan');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountFloorPlan({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('There is no floor plan');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountFloorPlan({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountFloorPlan({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountFloorPlan({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DrawingsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideDrawingsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(FloorPlanWidget);
    return repository;
  }
});
