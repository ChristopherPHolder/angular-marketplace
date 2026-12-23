import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { storagePlaceTitle } from '@marketplace/entities/storage-place/model';
import {
  StoragePlaceRepositoryFake,
  storagePlaceMother,
} from '@marketplace/entities/storage-place/testing';
import {
  PlacesSeed,
  providePlacesFakes,
} from '@marketplace/warehouse/places/testing';
import { StoragePlacesPage } from '../storage-places-page/storage-places-page';

describe(StoragePlacesPage, () => {
  it('shows what there is', async () => {
    const storagePlaces = storagePlaceMother.list(3, {});
    await openPage({ storagePlaces });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Storage places' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(storagePlaceTitle(storagePlaces[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      storagePlaces: [
        storagePlaceMother.build({ id: 'demo:1', code: 'Lantern' }),
        storagePlaceMother.build({ id: 'demo:2', code: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { storagePlaces: storagePlaceMother.list(2, {}) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const storagePlaces = storagePlaceMother.list(1, {});
    await openPage({ storagePlaces }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(StoragePlaceRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(storagePlaceTitle(storagePlaces[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      storagePlaces: storagePlaceMother.list(2, { status: 'open' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Block (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(StoragePlaceRepositoryFake)
          .getStoragePlaces()
          .map(({ status }) => status),
      )
      .toEqual(['blocked', 'blocked']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = storagePlaceMother.list(2);
    await openPage(
      {
        storagePlaces: [
          { ...first, status: 'open' },
          { ...second, status: 'blocked' },
        ],
      },
      '?status=blocked',
    );

    expect(
      (await screen.findAllByText(storagePlaceTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(storagePlaceTitle(first))).toEqual([]);
  });

  async function openPage(seed: PlacesSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        providePlacesFakes(seed),
        provideRouter(
          [{ path: 'page', component: StoragePlacesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(StoragePlaceRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
