import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { lotTitle } from '@marketplace/entities/lot/model';
import {
  LotRepositoryFake,
  lotMother,
} from '@marketplace/entities/lot/testing';
import { LotsSeed, provideLotsFakes } from '@marketplace/saleroom/lots/testing';
import { LotsPage } from '../lots-page/lots-page';

describe(LotsPage, () => {
  it('shows what there is', async () => {
    const lots = lotMother.list(3, {});
    await openPage({ lots });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Lots' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(lotTitle(lots[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      lots: [
        lotMother.build({ id: 'demo:1', title: 'Lantern' }),
        lotMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ lots: lotMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const lots = lotMother.list(1, {});
    await openPage({ lots }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(LotRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(lotTitle(lots[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ lots: lotMother.list(2, { status: 'draft' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Open again (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(LotRepositoryFake)
          .getLots()
          .map(({ status }) => status),
      )
      .toEqual(['open', 'open']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = lotMother.list(2);
    await openPage(
      {
        lots: [
          { ...first, status: 'draft' },
          { ...second, status: 'open' },
        ],
      },
      '?status=open',
    );

    expect(
      (await screen.findAllByText(lotTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(lotTitle(first))).toEqual([]);
  });

  async function openPage(seed: LotsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideLotsFakes(seed),
        provideRouter(
          [{ path: 'page', component: LotsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(LotRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
