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
import { seasonTitle } from '@marketplace/entities/season/model';
import {
  SeasonRepositoryFake,
  seasonMother,
} from '@marketplace/entities/season/testing';
import {
  SeasonsSeed,
  provideSeasonsFakes,
} from '@marketplace/venues/seasons/testing';
import { SeasonTicketsPage } from '../season-tickets-page/season-tickets-page';

describe(SeasonTicketsPage, () => {
  it('shows what there is', async () => {
    const seasons = seasonMother.list(3, {});
    await openPage({ seasons });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Season tickets' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(seasonTitle(seasons[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      seasons: [
        seasonMother.build({ id: 'demo:1', name: 'Lantern' }),
        seasonMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ seasons: seasonMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const seasons = seasonMother.list(1, {});
    await openPage({ seasons }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(SeasonRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(seasonTitle(seasons[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('removes what was chosen, after asking', async () => {
    await openPage({ seasons: seasonMother.list(2, {}) });

    await userEvent.click((await screen.findAllByRole('checkbox'))[1]);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Really remove them' }),
    );

    await expect
      .poll(() => TestBed.inject(SeasonRepositoryFake).getSeasons().length)
      .toBe(1);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = seasonMother.list(2);
    await openPage(
      {
        seasons: [
          { ...first, status: 'draft' },
          { ...second, status: 'on-sale' },
        ],
      },
      '?status=on-sale',
    );

    expect(
      (await screen.findAllByText(seasonTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(seasonTitle(first))).toEqual([]);
  });

  async function openPage(seed: SeasonsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideSeasonsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: SeasonTicketsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(SeasonRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
