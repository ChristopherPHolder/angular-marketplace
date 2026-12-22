import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { Quote } from '@marketplace/entities/quote/model';
import {
  QuoteRepositoryFake,
  quoteMother,
} from '@marketplace/entities/quote/testing';
import {
  CUSTOMER,
  provideOverviewFakes,
} from '@marketplace/services/overview/testing';
import { ServiceOfferPage } from './service-offer-page';

describe(ServiceOfferPage, () => {
  it('asks once more before a yes binds somebody', async () => {
    const { quotes } = await openOffer(OFFER);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Say yes' }),
    );
    const dialog = await screen.findByRole('dialog');
    expect(dialog.textContent).toContain('Heavy Haul gets €420 from you.');
    expect(quotes.getQuotes()[0].status).toBe('offered');
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Yes, I agree' }),
    );

    expect(
      await screen.findByText('You said yes. Heavy Haul takes it from here.'),
    ).toBeInstanceOf(HTMLElement);
    expect(quotes.getQuotes()[0].status).toBe('accepted');
  });

  it('sends the reason along with a no', async () => {
    const { api } = await openOffer(OFFER);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Say no' }),
    );
    const dialog = within(await screen.findByRole('dialog'));
    await userEvent.click(
      dialog.getByRole('radio', { name: 'Something is missing' }),
    );
    await userEvent.click(
      dialog.getByRole('button', { name: 'Say no to this offer' }),
    );

    await screen.findByText('You said no to this one.');
    expect(api.writes).toMatchObject([
      { body: { answers: { why: 'Something is missing' } } },
    ]);
  });

  it('compares it with others for the same thing', async () => {
    await openOffer(OFFER, {
      ...OFFER,
      id: 'demo:5',
      provider: 'Slow Mules',
      total: { amount: 380, currency: 'EUR' },
      includes: ['Insurance on the way'],
    });

    const cheaper = await screen.findByRole('columnheader', {
      name: /Slow Mules/,
    });
    const insurance = screen.getByRole('row', { name: /Insurance on the way/ });

    expect(cheaper.textContent).toContain('Costs least');
    expect(
      within(insurance)
        .getAllByRole('cell')
        .map((cell) => cell.textContent?.includes('No')),
    ).toEqual([false, true]);
  });

  it('takes no answer when it is too late', async () => {
    await openOffer({ ...OFFER, validUntil: '2026-03-08' });

    await screen.findByText(/This offer ran out on/);

    expect(screen.queryByRole('button', { name: 'Say yes' })).toBeNull();
  });

  it('leads to the payments of a loan', async () => {
    await openOffer({
      ...OFFER,
      kind: 'loan',
      status: 'accepted',
      total: { amount: 1200, currency: 'EUR' },
      monthly: { amount: 110, currency: 'EUR' },
      months: 12,
    });

    const link = await screen.findByRole('link', { name: 'See every payment' });

    expect(link.getAttribute('href')).toBe(
      '/wheels/services/finance/my-loan/demo:4',
    );
    expect(
      screen.getByText('What it costs on top').parentElement?.textContent,
    ).toContain('€120');
  });

  it('turns into a page to sign', async () => {
    await openOffer(OFFER);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show it on paper' }),
    );

    const clause = await screen.findByRole('heading', {
      name: 'How long the offer holds',
    });
    expect(clause.parentElement?.textContent).toContain('Until Mar 20, 2026');
  });

  async function openOffer(...offers: readonly Partial<Quote>[]) {
    vi.useFakeTimers({ toFake: ['Date'], now: Date.parse('2026-03-09') });
    onTestFinished(() => void vi.useRealTimers());
    TestBed.configureTestingModule({
      providers: [
        provideOverviewFakes({
          offers: offers.map((offer) => quoteMother.build(offer)),
          modules: ['services/finance'],
        }),
        provideRouter([
          { path: 'service-offer/:id', component: ServiceOfferPage },
          { path: '**', children: [] },
        ]),
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/service-offer/demo:4');
    return {
      quotes: TestBed.inject(QuoteRepositoryFake),
      api: TestBed.inject(ApiClientFake),
    };
  }
});

const OFFER: Partial<Quote> = {
  id: 'demo:4',
  kind: 'transport',
  status: 'offered',
  title: 'Door to door',
  provider: 'Heavy Haul',
  customerId: CUSTOMER,
  listingId: 'demo:77',
  total: { amount: 420, currency: 'EUR' },
  monthly: undefined,
  months: undefined,
  interest: undefined,
  includes: ['Loading and unloading'],
  validUntil: '2026-03-20',
};
