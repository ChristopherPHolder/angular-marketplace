import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { assetTitle } from '@marketplace/entities/asset/model';
import {
  AssetRepositoryFake,
  assetMother,
} from '@marketplace/entities/asset/testing';
import {
  KeysAndBadgesSeed,
  provideKeysAndBadgesFakes,
} from '@marketplace/facilities/keys-and-badges/testing';
import { BadgeHoldingsPage } from '../badge-holdings-page/badge-holdings-page';

describe(BadgeHoldingsPage, () => {
  it('shows the newest', async () => {
    openPage({ assets: [assetMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          assetTitle(assetMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ assets: assetMother.list(3, { status: 'available' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Available')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ assets: [] });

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
      (await screen.findAllByText(assetTitle(assetMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Access badges/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/facilities/keys-and-badges');
  });

  function openPage(seed: KeysAndBadgesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideKeysAndBadgesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(AssetRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(BadgeHoldingsPage);
    return fake;
  }
});
