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
import { lotTitle } from '@marketplace/entities/lot/model';
import {
  LotRepositoryFake,
  lotMother,
} from '@marketplace/entities/lot/testing';
import {
  UnsoldSeed,
  provideUnsoldFakes,
} from '@marketplace/saleroom/unsold/testing';
import { UnsoldLotsPage } from '../unsold-lots-page/unsold-lots-page';

describe(UnsoldLotsPage, () => {
  it('shows what there is', async () => {
    const lots = lotMother.list(3, { status: 'unsold' });
    await openPage({ lots });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Unsold lots' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(lotTitle(lots[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      lots: [
        lotMother.build({ id: 'demo:1', title: 'Lantern', status: 'unsold' }),
        lotMother.build({ id: 'demo:2', title: 'Compass', status: 'unsold' }),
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
      { lots: lotMother.list(2, { status: 'unsold' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const lots = lotMother.list(1, { status: 'unsold' });
    await openPage({ lots }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(LotRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(lotTitle(lots[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ lots: lotMother.list(2, { status: 'unsold' }) });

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

  async function openPage(seed: UnsoldSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideUnsoldFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: UnsoldLotsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(LotRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
