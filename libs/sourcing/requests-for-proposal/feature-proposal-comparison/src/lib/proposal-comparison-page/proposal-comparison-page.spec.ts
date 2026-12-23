import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { quoteTitle } from '@marketplace/entities/quote/model';
import {
  QuoteRepositoryFake,
  quoteMother,
} from '@marketplace/entities/quote/testing';
import {
  RequestsForProposalSeed,
  provideRequestsForProposalFakes,
} from '@marketplace/sourcing/requests-for-proposal/testing';
import { ProposalComparisonPage } from '../proposal-comparison-page/proposal-comparison-page';

describe(ProposalComparisonPage, () => {
  it('shows the newest', async () => {
    openPage({ quotes: [quoteMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          quoteTitle(quoteMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ quotes: quoteMother.list(3, { status: 'requested' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Requested')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ quotes: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(quoteTitle(quoteMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Proposal requests/ })
      ).getAttribute('href'),
    ).toBe('/wheels/sourcing/requests-for-proposal');
  });

  function openPage(seed: RequestsForProposalSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideRequestsForProposalFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(QuoteRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ProposalComparisonPage);
    return fake;
  }
});
