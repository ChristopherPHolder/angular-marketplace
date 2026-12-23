import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SizingLocalizationSeed,
  provideSizingLocalizationFakes,
} from '@marketplace/cross-border/sizing-localization/testing';
import {
  CategoryRepositoryFake,
  categoryMother,
} from '@marketplace/entities/category/testing';
import { TableGapsWidget } from '../table-gaps-widget/table-gaps-widget';

describe(TableGapsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountTableGaps({ options: { count: 2 } });

    await screen.findAllByText(categoryMother.list(1)[0].name);
    expect(screen.queryByText(categoryMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountTableGaps({ label: 'In a tab' });

    await screen.findAllByText(categoryMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Size tables missing' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountTableGaps({
      seed: { categories: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every table is there');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTableGaps({ seed: { categories: [] } });

    const words = await screen.findByText('Every table is there');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTableGaps({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountTableGaps();

    expect(
      (await screen.findAllByText(categoryMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountTableGaps({
    seed = { categories: categoryMother.list(4, { status: 'visible' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SizingLocalizationSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSizingLocalizationFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CategoryRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TableGapsWidget);
    return repository;
  }
});
