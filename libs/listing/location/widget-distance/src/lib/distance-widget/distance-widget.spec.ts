import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  LocationSeed,
  provideLocationFakes,
} from '@marketplace/listing/location/testing';
import { DistanceWidget } from '../distance-widget/distance-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'delivers-to': [
      'Northford 48100 | Brought to your door, 2 to 3 days',
      'Eastmere 48220 | Brought to your door, 3 to 4 days',
      'Lower Quay 48900 | Only to pick up, about 25 km from here',
    ],
  },
});

describe(DistanceWidget, () => {
  it('answers what somebody typed in', async () => {
    mountDistance();

    await userEvent.type(
      await screen.findByRole('textbox'),
      'Northford{Enter}',
    );

    expect((await screen.findByRole('status')).textContent).toContain(
      'Yes, it comes to Northford',
    );
  });

  it('answers an example somebody picks', async () => {
    mountDistance();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Northford' }),
    );

    expect(
      ((await screen.findByRole('textbox')) as HTMLInputElement).value,
    ).toBe('Northford');
    expect((await screen.findByRole('status')).textContent).toContain(
      'Yes, it comes to Northford',
    );
  });

  it('also says when it knows nothing like it', async () => {
    mountDistance();

    await userEvent.type(await screen.findByRole('textbox'), 'zzz{Enter}');

    expect((await screen.findByRole('status')).textContent).toContain(
      'The seller doesn’t say anything about zzz. Ask them',
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountDistance({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText(
      'The seller hasn’t said where it can be brought',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDistance({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'The seller hasn’t said where it can be brought',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountDistance({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDistance({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountDistance({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: LocationSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideLocationFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DistanceWidget);
    return repository;
  }
});
