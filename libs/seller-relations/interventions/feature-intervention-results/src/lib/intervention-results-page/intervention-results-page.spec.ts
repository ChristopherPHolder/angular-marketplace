import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { caseTitle } from '@marketplace/entities/case/model';
import {
  CaseRepositoryFake,
  caseMother,
} from '@marketplace/entities/case/testing';
import { Seller } from '@marketplace/entities/seller/model';
import {
  InterventionsSeed,
  provideInterventionsFakes,
} from '@marketplace/seller-relations/interventions/testing';
import { InterventionResultsPage } from '../intervention-results-page/intervention-results-page';

describe(InterventionResultsPage, () => {
  it('shows the newest', async () => {
    openPage({ cases: [caseMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          caseTitle(caseMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ cases: caseMother.list(3, { status: 'new' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('New')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ cases: [] });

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
      (await screen.findAllByText(caseTitle(caseMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Seller warnings/ })
      ).getAttribute('href'),
    ).toBe('/wheels/seller-relations/interventions');
  });

  function openPage(seed: InterventionsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideInterventionsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(CaseRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(InterventionResultsPage);
    return fake;
  }
});
