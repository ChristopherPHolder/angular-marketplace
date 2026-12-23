import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/developers/home/testing';
import { appTitle } from '@marketplace/entities/app/model';
import {
  AppRepositoryFake,
  appMother,
} from '@marketplace/entities/app/testing';
import { DeveloperHomePage } from '../developer-home-page/developer-home-page';

describe(DeveloperHomePage, () => {
  it('shows the newest', async () => {
    openPage({ apps: [appMother.build({ id: 'demo:3' })] });

    expect(
      (await screen.findAllByText(appTitle(appMother.build({ id: 'demo:3' }))))
        .length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ apps: appMother.list(3, { status: 'draft' }) });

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
    openPage({ apps: [] });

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
      (await screen.findAllByText(appTitle(appMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  function openPage(seed: HomeSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideHomeFakes(seed), provideRouter([])],
    });
    const fake = TestBed.inject(AppRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(DeveloperHomePage);
    return fake;
  }
});
