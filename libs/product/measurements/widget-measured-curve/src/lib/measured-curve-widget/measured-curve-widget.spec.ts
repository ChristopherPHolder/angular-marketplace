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
  MeasurementsSeed,
  provideMeasurementsFakes,
} from '@marketplace/product/measurements/testing';
import { MeasuredCurveWidget } from '../measured-curve-widget/measured-curve-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'measured-curve': [
      '10 % | 12',
      '25 % | 31',
      '50 % | 58',
      '75 % | 81',
      '100 % | 97',
    ],
  },
});

describe(MeasuredCurveWidget, () => {
  it('says which was the highest', async () => {
    mountMeasuredCurve();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('100 %');
  });

  it('has every number in its table', async () => {
    mountMeasuredCurve();
    const table = within(await screen.findByRole('table', { name: 'Output' }));

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(6);
  });

  it('disappears when there is nothing to show', async () => {
    mountMeasuredCurve({
      seed: { listings: [{ ...listing, attributes: {} }] },
    });

    const words = await screen.findByText('Nobody has measured it');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMeasuredCurve({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('Nobody has measured it');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountMeasuredCurve({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMeasuredCurve({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountMeasuredCurve({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: MeasurementsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideMeasurementsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MeasuredCurveWidget);
    return repository;
  }
});
