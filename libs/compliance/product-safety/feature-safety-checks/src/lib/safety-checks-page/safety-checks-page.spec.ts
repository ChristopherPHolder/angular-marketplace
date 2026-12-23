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
  ProductSafetySeed,
  provideProductSafetyFakes,
} from '@marketplace/compliance/product-safety/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { itemTitle } from '@marketplace/entities/item/model';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import { SafetyChecksPage } from '../safety-checks-page/safety-checks-page';

describe(SafetyChecksPage, () => {
  it('shows what there is', async () => {
    const items = itemMother.list(3, { status: 'review' });
    await openPage({ items });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Safety checks' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(itemTitle(items[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      items: [
        itemMother.build({ id: 'demo:1', name: 'Lantern', status: 'review' }),
        itemMother.build({ id: 'demo:2', name: 'Compass', status: 'review' }),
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
      { items: itemMother.list(2, { status: 'review' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const items = itemMother.list(1, { status: 'review' });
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

  async function openPage(
    seed: ProductSafetySeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideProductSafetyFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: SafetyChecksPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ItemRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
