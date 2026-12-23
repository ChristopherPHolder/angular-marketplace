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
import { itemTitle } from '@marketplace/entities/item/model';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import {
  ConfiguratorSeed,
  provideConfiguratorFakes,
} from '@marketplace/quoting/configurator/testing';
import { ConfigurableOffersPage } from '../configurable-offers-page/configurable-offers-page';

describe(ConfigurableOffersPage, () => {
  it('shows what there is', async () => {
    const items = itemMother.list(3, {});
    await openPage({ items });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Configurable offers',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(itemTitle(items[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      items: [
        itemMother.build({ id: 'demo:1', name: 'Lantern' }),
        itemMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ items: itemMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const items = itemMother.list(1, {});
    await openPage({ items }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ItemRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(itemTitle(items[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ items: itemMother.list(2, { status: 'review' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Approve (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(ItemRepositoryFake)
          .getItems()
          .map(({ status }) => status),
      )
      .toEqual(['approved', 'approved']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = itemMother.list(2);
    await openPage(
      {
        items: [
          { ...first, status: 'draft' },
          { ...second, status: 'review' },
        ],
      },
      '?status=review',
    );

    expect(
      (await screen.findAllByText(itemTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(itemTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: ConfiguratorSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideConfiguratorFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ConfigurableOffersPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ItemRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
