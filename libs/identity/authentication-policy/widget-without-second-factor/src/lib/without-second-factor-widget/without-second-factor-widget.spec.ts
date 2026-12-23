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
  AuthenticationPolicySeed,
  provideAuthenticationPolicyFakes,
} from '@marketplace/identity/authentication-policy/testing';
import { WithoutSecondFactorWidget } from '../without-second-factor-widget/without-second-factor-widget';

describe(WithoutSecondFactorWidget, () => {
  it('shows no more than the market wants', async () => {
    mountWithoutSecondFactor({ options: { count: 2 } });

    await screen.findAllByText(userMother.list(1)[0].name);
    expect(screen.queryByText(userMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountWithoutSecondFactor({ label: 'In a tab' });

    await screen.findAllByText(userMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Without second factor' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountWithoutSecondFactor({
      seed: { users: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Everybody has a second factor');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWithoutSecondFactor({ seed: { users: [] } });

    const words = await screen.findByText('Everybody has a second factor');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWithoutSecondFactor({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountWithoutSecondFactor();

    expect(
      (await screen.findAllByText(userMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountWithoutSecondFactor({
    seed = { users: userMother.list(4, { status: 'active', verified: false }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AuthenticationPolicySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAuthenticationPolicyFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(UserRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(WithoutSecondFactorWidget);
    return repository;
  }
});
