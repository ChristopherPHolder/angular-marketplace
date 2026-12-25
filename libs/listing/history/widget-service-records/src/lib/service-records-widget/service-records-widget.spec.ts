import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideHistoryFakes } from '@marketplace/listing/history/testing';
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

  it.each(['table', 'timeline'])(
    'says what matters as “%s”',
    async (design) => {
      mountServiceRecords({ design });

      expect(
        (await screen.findAllByText('Yearly service')).length,
      ).toBeGreaterThan(0);
    },
  );

  function mountServiceRecords(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideHistoryFakes({ listings: [listing] }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ServiceRecordsWidget);
  }
});
