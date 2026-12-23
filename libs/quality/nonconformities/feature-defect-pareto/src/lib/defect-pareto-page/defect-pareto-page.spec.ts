import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { incidentTitle } from '@marketplace/entities/incident/model';
import {
  IncidentRepositoryFake,
  incidentMother,
} from '@marketplace/entities/incident/testing';
import {
  NonconformitiesSeed,
  provideNonconformitiesFakes,
} from '@marketplace/quality/nonconformities/testing';
import { DefectParetoPage } from '../defect-pareto-page/defect-pareto-page';

describe(DefectParetoPage, () => {
  it('shows the newest', async () => {
    openPage({ incidents: [incidentMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          incidentTitle(incidentMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ incidents: incidentMother.list(3, { status: 'open' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Open')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ incidents: [] });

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
      (await screen.findAllByText(incidentTitle(incidentMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Nonconformities/ })
      ).getAttribute('href'),
    ).toBe('/wheels/quality/nonconformities');
  });

  function openPage(seed: NonconformitiesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideNonconformitiesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(IncidentRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(DefectParetoPage);
    return fake;
  }
});
