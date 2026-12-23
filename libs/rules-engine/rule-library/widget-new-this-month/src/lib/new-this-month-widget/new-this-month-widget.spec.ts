import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  AppRepositoryFake,
  appMother,
} from '@marketplace/entities/app/testing';
import {
  RuleLibrarySeed,
  provideRuleLibraryFakes,
} from '@marketplace/rules-engine/rule-library/testing';
import { NewThisMonthWidget } from '../new-this-month-widget/new-this-month-widget';

describe(NewThisMonthWidget, () => {
  it('shows no more than the market wants', async () => {
    mountNewThisMonth({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(appMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountNewThisMonth({ label: 'In a tab' });

    await screen.findAllByText(appMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'New in the library' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountNewThisMonth({ seed: { apps: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing new this month');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNewThisMonth({ seed: { apps: [] } });

    const words = await screen.findByText('Nothing new this month');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNewThisMonth({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountNewThisMonth();

    expect(
      (await screen.findAllByText(appMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountNewThisMonth({
    seed = {
      apps: appMother.list(4, {
        status: 'live',
        updatedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RuleLibrarySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRuleLibraryFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(AppRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NewThisMonthWidget);
    return repository;
  }
});
