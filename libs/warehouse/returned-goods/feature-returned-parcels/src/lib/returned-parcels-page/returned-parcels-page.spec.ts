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
import { claimTitle } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import {
  ReturnedGoodsSeed,
  provideReturnedGoodsFakes,
} from '@marketplace/warehouse/returned-goods/testing';
import { ReturnedParcelsPage } from '../returned-parcels-page/returned-parcels-page';

describe(ReturnedParcelsPage, () => {
  it('shows what there is', async () => {
    const claims = claimMother.list(3, {});
    await openPage({ claims });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Returned parcels',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(claimTitle(claims[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      claims: [
        claimMother.build({ id: 'demo:1', subject: 'Lantern' }),
        claimMother.build({ id: 'demo:2', subject: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ claims: claimMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const claims = claimMother.list(1, {});
    await openPage({ claims }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ClaimRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(claimTitle(claims[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ claims: claimMother.list(2, { status: 'open' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Decide (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(ClaimRepositoryFake)
          .getClaims()
          .map(({ status }) => status),
      )
      .toEqual(['decided', 'decided']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = claimMother.list(2);
    await openPage(
      {
        claims: [
          { ...first, status: 'open' },
          { ...second, status: 'waiting-for-seller' },
        ],
      },
      '?status=waiting-for-seller',
    );

    expect(
      (await screen.findAllByText(claimTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(claimTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: ReturnedGoodsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideReturnedGoodsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ReturnedParcelsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ClaimRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
