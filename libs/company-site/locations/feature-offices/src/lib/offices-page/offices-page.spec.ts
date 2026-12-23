import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  LocationsSeed,
  provideLocationsFakes,
} from '@marketplace/company-site/locations/testing';
import { storeTitle } from '@marketplace/entities/store/model';
import {
  StoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';
import { OfficesPage } from '../offices-page/offices-page';

describe(OfficesPage, () => {
  it('shows what there is', async () => {
    const stores = storeMother.list(3, {});
    await openPage({ stores });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Offices' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(storeTitle(stores[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      stores: [
        storeMother.build({ id: 'demo:1', name: 'Lantern' }),
        storeMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ stores: storeMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const stores = storeMother.list(1, {});
    await openPage({ stores }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(StoreRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(storeTitle(stores[0]))).length,
    ).toBeGreaterThan(0);
  });

  async function openPage(seed: LocationsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideLocationsFakes(seed),
        provideRouter(
          [{ path: 'page', component: OfficesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(StoreRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
