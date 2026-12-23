import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { reportTitle } from '@marketplace/entities/report/model';
import {
  ReportRepositoryFake,
  reportMother,
} from '@marketplace/entities/report/testing';
import {
  TransparencySeed,
  provideTransparencyFakes,
} from '@marketplace/trust-safety/transparency/testing';
import { ModerationFiguresPage } from '../moderation-figures-page/moderation-figures-page';

describe(ModerationFiguresPage, () => {
  it('shows the newest', async () => {
    openPage({ reports: [reportMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          reportTitle(reportMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ reports: reportMother.list(3, { status: 'draft' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Draft')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ reports: [] });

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
      (await screen.findAllByText(reportTitle(reportMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Transparency reports/ })
      ).getAttribute('href'),
    ).toBe('/wheels/trust-safety/transparency');
  });

  function openPage(seed: TransparencySeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideTransparencyFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ReportRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ModerationFiguresPage);
    return fake;
  }
});
