import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CatalogRepositoryFake,
  catalogMother,
} from '@marketplace/entities/catalog/testing';
import {
  GuidedBuyingSeed,
  provideGuidedBuyingFakes,
} from '@marketplace/procurement/guided-buying/testing';
import { PreferredChoiceWidget } from '../preferred-choice-widget/preferred-choice-widget';

describe(PreferredChoiceWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountPreferredChoice({
      seed: { catalogs: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No catalog is published yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPreferredChoice({ seed: { catalogs: [] } });

    const words = await screen.findByText('No catalog is published yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPreferredChoice({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPreferredChoice();

    expect(
      (await screen.findAllByText(catalogMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountPreferredChoice({
    seed = { catalogs: catalogMother.list(4, { status: 'published' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: GuidedBuyingSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideGuidedBuyingFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CatalogRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PreferredChoiceWidget);
    return repository;
  }
});
