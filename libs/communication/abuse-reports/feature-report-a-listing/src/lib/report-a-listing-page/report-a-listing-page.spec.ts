import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideAbuseReportsFakes } from '@marketplace/communication/abuse-reports/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { AbuseReportRepositoryFake } from '@marketplace/entities/abuse-report/testing';
import { ReportAListingPage } from '../report-a-listing-page/report-a-listing-page';

describe(ReportAListingPage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({
      'What is reported': 'Harbour',
      Reported: 'Listing',
      Reason: 'Fraud',
      'What happened': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the report' }),
    );

    expect(
      await screen.findByText('Thank you. We look at it today.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      TestBed.inject(AbuseReportRepositoryFake).getAbuseReports(),
    ).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the report' }),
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
      await screen.findByRole('button', { name: 'Send the report' }),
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
        provideAbuseReportsFakes({ abuseReports: [] }),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(ReportAListingPage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
  }
});
