import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  UserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import {
  TiersProgramSeed,
  provideTiersProgramFakes,
} from '@marketplace/rewards/tiers-program/testing';
import { NearNextLevelWidget } from '../near-next-level-widget/near-next-level-widget';

describe(NearNextLevelWidget, () => {
  it('shows no more than the market wants', async () => {
    mountNearNextLevel({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(userMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountNearNextLevel({ label: 'In a tab' });

    await screen.findAllByText(userMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Close to the next level' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountNearNextLevel({ seed: { users: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nobody is close');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNearNextLevel({ seed: { users: [] } });

    const words = await screen.findByText('Nobody is close');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNearNextLevel({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountNearNextLevel();

    expect(
      (await screen.findAllByText(userMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountNearNextLevel({
    seed = { users: userMother.list(4, { status: 'active', purchases: 7 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TiersProgramSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTiersProgramFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(UserRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NearNextLevelWidget);
    return repository;
  }
});
