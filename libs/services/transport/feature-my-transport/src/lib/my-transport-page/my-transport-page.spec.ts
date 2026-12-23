import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { quoteMother } from '@marketplace/entities/quote/testing';
import {
  BOOKED_TRANSPORT,
  provideTransportFakes,
} from '@marketplace/services/transport/testing';
import { MyTransportPage } from './my-transport-page';

describe(MyTransportPage, () => {
  it('says between which days it is on its way', async () => {
    await openTransport();

    // Booked on the 9th: the first tour is the day after, the last ten days on.
    expect((await dayOf('Picked up, from this day on'))?.textContent).toContain(
      'Mar 10, 2026',
    );
    expect(
      (await dayOf('With you, on this day at the latest'))?.textContent,
    ).toContain('Mar 19, 2026');
  });

  it('says what to do with something that doesn’t roll', async () => {
    await openTransport();

    expect(
      await screen.findByText('Pack what can break, and empty the drawers.'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('leads to the offer while nobody said yes', async () => {
    await openTransport({ status: 'offered' });

    const link = await screen.findByRole('link', { name: 'See the offer' });

    expect(link.getAttribute('href')).toBe(
      '/wheels/services/overview/service-offer/demo:6',
    );
  });

  const dayOf = async (heading: string) =>
    (await screen.findByText(heading)).closest('ds-timeline-item');

  async function openTransport(
    changes: Parameters<typeof quoteMother.build>[0] = {},
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideTransportFakes({
          offers: [quoteMother.build({ ...BOOKED_TRANSPORT, ...changes })],
        }),
        provideRouter([
          { path: 'my-transport/:id', component: MyTransportPage },
          { path: '**', children: [] },
        ]),
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/my-transport/demo:6');
  }
});
