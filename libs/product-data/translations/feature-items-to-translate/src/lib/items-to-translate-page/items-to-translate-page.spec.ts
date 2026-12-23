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
  TranslationsSeed,
  provideTranslationsFakes,
} from '@marketplace/product-data/translations/testing';
import { ItemsToTranslatePage } from '../items-to-translate-page/items-to-translate-page';

describe(ItemsToTranslatePage, () => {
  it('shows what there is', async () => {
    const items = itemMother.list(3, { status: 'approved' });
    await openPage({ items });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Items to translate',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(itemTitle(items[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      items: [
        itemMother.build({ id: 'demo:1', name: 'Lantern', status: 'approved' }),
        itemMother.build({ id: 'demo:2', name: 'Compass', status: 'approved' }),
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
      { items: itemMother.list(2, { status: 'approved' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const items = itemMother.list(1, { status: 'approved' });
    await openPage({ items }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ItemRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(itemTitle(items[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('removes what was chosen, after asking', async () => {
    await openPage({ items: itemMother.list(2, { status: 'approved' }) });

    await userEvent.click((await screen.findAllByRole('checkbox'))[1]);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Really remove them' }),
    );

    await expect
      .poll(() => TestBed.inject(ItemRepositoryFake).getItems().length)
      .toBe(1);
  });

  async function openPage(
    seed: TranslationsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideTranslationsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ItemsToTranslatePage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ItemRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
