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
  HistorySeed,
  provideHistoryFakes,
} from '@marketplace/listing/history/testing';
import { ServiceRecordsWidget } from '../service-records-widget/service-records-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'service-history': [
      '2025-11-08 | Yearly service | Harlow & Pike | 240',
      '2025-02-19 | Worn parts replaced | Harlow & Pike | 385',
      '2023-10-30 | Yearly service | Tidewater Workshop | 210',
      '2022-03-14 | Repair after a scratch | Tidewater Workshop | 95',
    ],
  },
});

describe(ServiceRecordsWidget, () => {
  it('has a point on the line for each, in the order of the seller', async () => {
    mountServiceRecords({ design: 'timeline' });

    const points = await screen.findAllByRole('listitem');
    expect(points).toHaveLength(4);
    expect(points[3].textContent).toContain('Repair after a scratch');
  });

  it('has a row for each, below one that names the columns', async () => {
    mountServiceRecords({ design: 'table' });

    expect(await screen.findAllByRole('columnheader')).toHaveLength(4);
    await expect.poll(() => screen.getAllByRole('row').length).toBe(5);
  });

  it('disappears when there is nothing to show', async () => {
    mountServiceRecords({
      seed: { listings: [{ ...listing, attributes: {} }] },
    });

    const words = await screen.findByText('There is no service history');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountServiceRecords({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('There is no service history');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountServiceRecords({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountServiceRecords({ refusal: 503 });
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
      mountServiceRecords({ design });

      expect(
        (await screen.findAllByText('Yearly service')).length,
      ).toBeGreaterThan(0);
    },
  );

  function mountServiceRecords({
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
    TestBed.createComponent(ServiceRecordsWidget);
    return repository;
  }
});
