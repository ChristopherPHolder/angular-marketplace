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
import { sellerTitle } from '@marketplace/entities/seller/model';
import {
  SellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import {
  SellersSeed,
  provideSellersFakes,
} from '@marketplace/listing/sellers/testing';
import { SellerDirectoryPage } from '../seller-directory-page/seller-directory-page';

describe(SellerDirectoryPage, () => {
  it('shows what there is', async () => {
    const sellers = sellerMother.list(3, { status: 'active' });
    await openPage({ sellers });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Seller directory',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(sellerTitle(sellers[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      sellers: [
        sellerMother.build({ id: 'demo:1', name: 'Lantern', status: 'active' }),
        sellerMother.build({ id: 'demo:2', name: 'Compass', status: 'active' }),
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
      { sellers: sellerMother.list(2, { status: 'active' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const sellers = sellerMother.list(1, { status: 'active' });
    await openPage({ sellers }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(SellerRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(sellerTitle(sellers[0]))).length,
    ).toBeGreaterThan(0);
  });

  async function openPage(seed: SellersSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideSellersFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: SellerDirectoryPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(SellerRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
