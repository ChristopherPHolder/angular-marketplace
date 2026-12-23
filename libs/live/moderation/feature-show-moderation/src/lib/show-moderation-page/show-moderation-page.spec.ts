import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { abuseReportTitle } from '@marketplace/entities/abuse-report/model';
import {
  AbuseReportRepositoryFake,
  abuseReportMother,
} from '@marketplace/entities/abuse-report/testing';
import {
  ModerationSeed,
  provideModerationFakes,
} from '@marketplace/live/moderation/testing';
import { ShowModerationPage } from '../show-moderation-page/show-moderation-page';

describe(ShowModerationPage, () => {
  it('shows the newest', async () => {
    openPage({ abuseReports: [abuseReportMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          abuseReportTitle(abuseReportMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ abuseReports: abuseReportMother.list(3, { status: 'open' }) });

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
    openPage({ abuseReports: [] });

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
      (
        await screen.findAllByText(
          abuseReportTitle(abuseReportMother.list(5)[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function openPage(seed: ModerationSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideModerationFakes(seed), provideRouter([])],
    });
    const fake = TestBed.inject(AbuseReportRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ShowModerationPage);
    return fake;
  }
});
