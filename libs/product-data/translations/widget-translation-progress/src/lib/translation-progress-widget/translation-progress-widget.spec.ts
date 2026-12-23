import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import {
  TranslationsSeed,
  provideTranslationsFakes,
} from '@marketplace/product-data/translations/testing';
import { TranslationProgressWidget } from '../translation-progress-widget/translation-progress-widget';

const itemsInTest = (
  ['approved', 'approved', 'approved', 'review', 'review', 'draft'] as const
).map((status, index) => itemMother.build({ id: `demo:${index + 1}`, status }));

describe(TranslationProgressWidget, () => {
  it('starts with the largest', async () => {
    mountTranslationProgress();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Ready to translate');
  });

  it('disappears when there is nothing to show', async () => {
    mountTranslationProgress({
      seed: { items: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no items yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTranslationProgress({ seed: { items: [] } });

    const words = await screen.findByText('There are no items yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTranslationProgress({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountTranslationProgress({
    seed = { items: itemsInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TranslationsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTranslationsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TranslationProgressWidget);
    return repository;
  }
});
