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
import { coverTitle } from '@marketplace/entities/cover/model';
import {
  CoverRepositoryFake,
  coverMother,
} from '@marketplace/entities/cover/testing';
import {
  RenewalsDeskSeed,
  provideRenewalsDeskFakes,
} from '@marketplace/insurance/renewals-desk/testing';
import { CoversDuePage } from '../covers-due-page/covers-due-page';

describe(CoversDuePage, () => {
  it('shows what there is', async () => {
    const covers = coverMother.list(3, {});
    await openPage({ covers });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Covers due' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(coverTitle(covers[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ covers: coverMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const covers = coverMother.list(1, {});
    await openPage({ covers }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(CoverRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(coverTitle(covers[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ covers: coverMother.list(2, { status: 'quoted' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Make active (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(CoverRepositoryFake)
          .getCovers()
          .map(({ status }) => status),
      )
      .toEqual(['active', 'active']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = coverMother.list(2);
    await openPage(
      {
        covers: [
          { ...first, status: 'quoted' },
          { ...second, status: 'active' },
        ],
      },
      '?status=active',
    );

    expect(
      (await screen.findAllByText(coverTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(coverTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: RenewalsDeskSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideRenewalsDeskFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: CoversDuePage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(CoverRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
