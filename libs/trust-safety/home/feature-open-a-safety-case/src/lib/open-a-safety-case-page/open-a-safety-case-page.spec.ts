import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { AbuseReportRepositoryFake } from '@marketplace/entities/abuse-report/testing';
import { provideHomeFakes } from '@marketplace/trust-safety/home/testing';
import { OpenASafetyCasePage } from '../open-a-safety-case-page/open-a-safety-case-page';

describe(OpenASafetyCasePage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({
      'What is reported': 'Harbour',
      Reported: 'Listing',
      Reason: 'Fraud',
      'What happened': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Open the case' }),
    );

    expect(
      await screen.findByText('The case is open and in the queue.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      TestBed.inject(AbuseReportRepositoryFake).getAbuseReports(),
    ).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Open the case' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(AbuseReportRepositoryFake).getAbuseReports()).toEqual(
      [],
    );
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(AbuseReportRepositoryFake).refuse(503);
    await fillInForm({
      'What is reported': 'Harbour',
      Reported: 'Listing',
      Reason: 'Fraud',
      'What happened': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Open the case' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideHomeFakes({ abuseReports: [] }),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(OpenASafetyCasePage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
  }
});
