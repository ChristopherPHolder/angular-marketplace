import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CategoryRepositoryFake,
  categoryMother,
} from '@marketplace/entities/category/testing';
import {
  PoliciesSeed,
  providePoliciesFakes,
} from '@marketplace/returns-center/policies/testing';
import { PolicyGapsWidget } from '../policy-gaps-widget/policy-gaps-widget';

describe(PolicyGapsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountPolicyGaps({ options: { count: 2 } });

    await screen.findAllByText(categoryMother.list(1)[0].name);
    expect(screen.queryByText(categoryMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountPolicyGaps({ label: 'In a tab' });

    await screen.findAllByText(categoryMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Categories without a policy' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountPolicyGaps({
      seed: { categories: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every category is covered');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPolicyGaps({ seed: { categories: [] } });

    const words = await screen.findByText('Every category is covered');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPolicyGaps({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPolicyGaps();

    expect(
      (await screen.findAllByText(categoryMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountPolicyGaps({
    seed = { categories: categoryMother.list(4, { status: 'hidden' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PoliciesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePoliciesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CategoryRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PolicyGapsWidget);
    return repository;
  }
});
