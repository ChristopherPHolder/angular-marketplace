import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { bookingMother } from '@marketplace/entities/booking/testing';
import { quoteMother } from '@marketplace/entities/quote/testing';
import {
  CUSTOMER,
  OverviewSeed,
  provideOverviewFakes,
} from '@marketplace/services/overview/testing';
import { MyServicesPage } from './my-services-page';

describe(MyServicesPage, () => {
  it('sorts offers by what they need from somebody', async () => {
    await openServices({
      offers: [
        offer({ title: 'Door to door', status: 'offered' }),
        offer({ title: 'Home and away', status: 'accepted', kind: 'loan' }),
        offer({ title: 'A close look', status: 'requested' }),
      ],
    });

    expect(await linksIn('Waiting for your answer')).toEqual(['Door to door']);
    expect(await linksIn('What you have')).toEqual(['Home and away']);
    expect(await linksIn('We are asking')).toEqual(['A close look']);
  });

  it('keeps the chosen kind in the address', async () => {
    const harness = await openServices({
      offers: [
        offer({ title: 'Door to door', status: 'offered', kind: 'transport' }),
        offer({ title: 'Home and away', status: 'offered', kind: 'loan' }),
      ],
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Loan (1)' }),
    );

    await expect
      .poll(() => linksIn('Waiting for your answer'))
      .toEqual(['Home and away']);
    expect(harness.routeNativeElement?.ownerDocument).toBeDefined();
  });

  it('shows days to come, not those that are over', async () => {
    await openServices({
      appointments: [
        appointment({ listingName: 'Red van', endsAt: '2026-03-12T10:00:00Z' }),
        appointment({
          listingName: 'Old boat',
          endsAt: '2026-03-01T10:00:00Z',
        }),
      ],
    });

    const days = await screen.findByRole('region', {
      name: 'In your calendar',
    });

    expect(days.textContent).toContain('Red van');
    expect(days.textContent).not.toContain('Old boat');
  });

  it('leads to what was found, once somebody was there', async () => {
    await openServices({
      modules: ['services/inspections'],
      appointments: [
        appointment({ id: 'demo:5', endsAt: '2026-03-01T10:00:00Z' }),
      ],
    });

    const reports = await screen.findByRole('region', { name: 'Reports' });

    expect(within(reports).getByRole('link').getAttribute('href')).toBe(
      '/wheels/services/inspections/inspection/demo:5',
    );
  });

  it('leads to the handover of what somebody borrows with a deposit', async () => {
    const deposit = { amount: 200, currency: 'EUR' };
    await openServices({
      modules: ['services/rentals'],
      appointments: [
        appointment({ id: 'demo:3', kind: 'stay', deposit }),
        appointment({ id: 'demo:4', kind: 'stay', deposit: undefined }),
      ],
    });

    const rentals = await screen.findByRole('region', {
      name: 'What you borrow',
    });

    expect(
      within(rentals)
        .getAllByRole('link')
        .map((link) => link.getAttribute('href')),
    ).toEqual(['/wheels/services/rentals/demo:3']);
  });

  it('leads to what this market does, and nothing else', async () => {
    await openServices({ modules: ['services/transport'] });

    await screen.findByText('You haven’t asked for anything yet');

    expect(await linksIn('What we can do for you')).toEqual(['Have it moved']);
  });

  async function linksIn(heading: string) {
    const region = await screen.findByRole('region', { name: heading });
    return within(region)
      .getAllByRole('link')
      .map((link) => link.textContent?.trim());
  }

  async function openServices(seed: OverviewSeed) {
    vi.useFakeTimers({ toFake: ['Date'], now: Date.parse('2026-03-09') });
    onTestFinished(() => void vi.useRealTimers());
    TestBed.configureTestingModule({
      providers: [
        provideOverviewFakes(seed),
        provideRouter([
          { path: 'my-services', component: MyServicesPage },
          { path: '**', children: [] },
        ]),
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/my-services');
    return harness;
  }

  const offer = (changes: Parameters<typeof quoteMother.build>[0]) =>
    quoteMother.build({
      id: `demo:${changes?.title}`,
      customerId: CUSTOMER,
      validUntil: '2026-03-20',
      ...changes,
    });
  const appointment = (changes: Parameters<typeof bookingMother.build>[0]) =>
    bookingMother.build({
      id: `demo:${changes?.listingName}`,
      guestId: CUSTOMER,
      kind: 'appointment',
      status: 'confirmed',
      ...changes,
    });
});
