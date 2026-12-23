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
import { priceListTitle } from '@marketplace/entities/price-list/model';
import {
  PriceListRepositoryFake,
  priceListMother,
} from '@marketplace/entities/price-list/testing';
import {
  MarkdownsSeed,
  provideMarkdownsFakes,
} from '@marketplace/planning/markdowns/testing';
import { MarkdownPlansPage } from '../markdown-plans-page/markdown-plans-page';

describe(MarkdownPlansPage, () => {
  it('shows what there is', async () => {
    const priceLists = priceListMother.list(3, {});
    await openPage({ priceLists });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Markdown plans' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(priceListTitle(priceLists[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      priceLists: [
        priceListMother.build({ id: 'demo:1', name: 'Lantern' }),
        priceListMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ priceLists: priceListMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const priceLists = priceListMother.list(1, {});
    await openPage({ priceLists }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(PriceListRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(priceListTitle(priceLists[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      priceLists: priceListMother.list(2, { status: 'draft' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Make active (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(PriceListRepositoryFake)
          .getPriceLists()
          .map(({ status }) => status),
      )
      .toEqual(['active', 'active']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = priceListMother.list(2);
    await openPage(
      {
        priceLists: [
          { ...first, status: 'draft' },
          { ...second, status: 'active' },
        ],
      },
      '?status=active',
    );

    expect(
      (await screen.findAllByText(priceListTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(priceListTitle(first))).toEqual([]);
  });

  async function openPage(seed: MarkdownsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideMarkdownsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: MarkdownPlansPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(PriceListRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
