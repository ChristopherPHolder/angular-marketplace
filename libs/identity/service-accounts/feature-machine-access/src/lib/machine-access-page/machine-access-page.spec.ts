import { Service } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { apiKeyTitle } from '@marketplace/entities/api-key/model';
import {
  ApiKeyRepositoryFake,
  apiKeyMother,
} from '@marketplace/entities/api-key/testing';
import {
  ServiceAccountsSeed,
  provideServiceAccountsFakes,
} from '@marketplace/identity/service-accounts/testing';
import { MachineAccessPage } from '../machine-access-page/machine-access-page';

describe(MachineAccessPage, () => {
  it('shows the newest', async () => {
    openPage({ apiKeys: [apiKeyMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          apiKeyTitle(apiKeyMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ apiKeys: apiKeyMother.list(3, { status: 'active' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Active')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ apiKeys: [] });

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
      (await screen.findAllByText(apiKeyTitle(apiKeyMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Service accounts/ })
      ).getAttribute('href'),
    ).toBe('/wheels/identity/service-accounts');
  });

  function openPage(seed: ServiceAccountsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideServiceAccountsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ApiKeyRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(MachineAccessPage);
    return fake;
  }
});
