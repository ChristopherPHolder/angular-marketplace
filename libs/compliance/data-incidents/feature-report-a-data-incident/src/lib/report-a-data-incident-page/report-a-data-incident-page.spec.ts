import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideDataIncidentsFakes } from '@marketplace/compliance/data-incidents/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { CaseRepositoryFake } from '@marketplace/entities/case/testing';
import { ReportADataIncidentPage } from '../report-a-data-incident-page/report-a-data-incident-page';

describe(ReportADataIncidentPage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({
      Subject: 'Harbour',
      'What it is about': 'Close to the water, if possible',
      Topic: 'Account',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Report it' }),
    );

    expect(
      await screen.findByText(
        'It is reported. Somebody takes it over within an hour.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(CaseRepositoryFake).getCases()).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Report it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(CaseRepositoryFake).getCases()).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(CaseRepositoryFake).refuse(503);
    await fillInForm({
      Subject: 'Harbour',
      'What it is about': 'Close to the water, if possible',
      Topic: 'Account',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Report it' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [provideDataIncidentsFakes({ cases: [] }), provideRouter([])],
    });
    TestBed.createComponent(ReportADataIncidentPage);
  }
});
