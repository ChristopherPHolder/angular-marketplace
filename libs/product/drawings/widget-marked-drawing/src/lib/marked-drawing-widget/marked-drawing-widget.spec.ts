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
import { MarkedDrawingWidget } from '../marked-drawing-widget/marked-drawing-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'marked-parts': [
      'Handle | 20 | 30 | Folds away for storage',
      'Switch | 55 | 22 | Two speeds',
      'Cable | 80 | 70 | Five metres, rolls up inside',
      'Base | 45 | 85 | Rubber feet, no scratches',
    ],
  },
});

describe(MarkedDrawingWidget, () => {
  it('explains every number', async () => {
    mountMarkedDrawing();

    const parts = await screen.findAllByRole('listitem');
    expect(parts).toHaveLength(4);
    expect(parts[1].textContent).toContain('Two speeds');
  });

  it('has a pin for every number, where it belongs', async () => {
    mountMarkedDrawing();

    const pin = await screen.findByText('2', { selector: '.pin' });
    expect(pin.style.insetInlineStart).toBe('55%');
    expect(pin.style.insetBlockStart).toBe('22%');
  });

  it('disappears when there is nothing to show', async () => {
    mountMarkedDrawing({
      seed: { listings: [{ ...listing, attributes: {} }] },
    });

    const words = await screen.findByText('Nobody has drawn it yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMarkedDrawing({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('Nobody has drawn it yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountMarkedDrawing({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMarkedDrawing({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountMarkedDrawing({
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
    TestBed.createComponent(MarkedDrawingWidget);
    return repository;
  }
});
