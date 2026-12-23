import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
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
import { AccessBadgesPage } from '../access-badges-page/access-badges-page';

describe(AccessBadgesPage, () => {
  it('shows what there is', async () => {
    const assets = assetMother.list(3, {});
    await openPage({ assets });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Access badges' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(assetTitle(assets[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      assets: [
        assetMother.build({ id: 'demo:1', name: 'Lantern' }),
        assetMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ assets: assetMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const assets = assetMother.list(1, {});
    await openPage({ assets }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(AssetRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(assetTitle(assets[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ assets: assetMother.list(2, { status: 'available' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Retire (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(AssetRepositoryFake)
          .getAssets()
          .map(({ status }) => status),
      )
      .toEqual(['retired', 'retired']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = assetMother.list(2);
    await openPage(
      {
        assets: [
          { ...first, status: 'available' },
          { ...second, status: 'out' },
        ],
      },
      '?status=out',
    );

    expect(
      (await screen.findAllByText(assetTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(assetTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: KeysAndBadgesSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideKeysAndBadgesFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: AccessBadgesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(AssetRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
