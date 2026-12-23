import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { releaseTitle } from '@marketplace/entities/release/model';
import {
  ReleaseRepositoryFake,
  releaseMother,
} from '@marketplace/entities/release/testing';
import {
  EnvironmentsSeed,
  provideEnvironmentsFakes,
} from '@marketplace/integrations/environments/testing';
import { PromotionStatusPage } from '../promotion-status-page/promotion-status-page';

describe(PromotionStatusPage, () => {
  it('shows the newest', async () => {
    openPage({ releases: [releaseMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          releaseTitle(releaseMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ releases: releaseMother.list(3, { status: 'planned' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Planned')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ releases: [] });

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
      (await screen.findAllByText(releaseTitle(releaseMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Integration environments/ })
      ).getAttribute('href'),
    ).toBe('/wheels/integrations/environments');
  });

  function openPage(seed: EnvironmentsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideEnvironmentsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ReleaseRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(PromotionStatusPage);
    return fake;
  }
});
