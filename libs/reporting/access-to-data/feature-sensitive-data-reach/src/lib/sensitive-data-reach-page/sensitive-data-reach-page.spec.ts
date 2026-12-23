import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { Report } from '@marketplace/entities/report/model';
import { roleTitle } from '@marketplace/entities/role/model';
import {
  RoleRepositoryFake,
  roleMother,
} from '@marketplace/entities/role/testing';
import {
  AccessToDataSeed,
  provideAccessToDataFakes,
} from '@marketplace/reporting/access-to-data/testing';
import { SensitiveDataReachPage } from '../sensitive-data-reach-page/sensitive-data-reach-page';

describe(SensitiveDataReachPage, () => {
  it('shows the newest', async () => {
    openPage({ roles: [roleMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          roleTitle(roleMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ roles: roleMother.list(3, { status: 'draft' }) });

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
    openPage({ roles: [] });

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
      (await screen.findAllByText(roleTitle(roleMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Report permissions/ })
      ).getAttribute('href'),
    ).toBe('/wheels/reporting/access-to-data');
  });

  function openPage(seed: AccessToDataSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideAccessToDataFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(RoleRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(SensitiveDataReachPage);
    return fake;
  }
});
