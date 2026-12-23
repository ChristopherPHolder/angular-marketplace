import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PolicyRepositoryFake,
  policyMother,
} from '@marketplace/entities/policy/testing';
import {
  AuthenticationPolicySeed,
  provideAuthenticationPolicyFakes,
} from '@marketplace/identity/authentication-policy/testing';
import { PolicyExceptionsWidget } from '../policy-exceptions-widget/policy-exceptions-widget';

describe(PolicyExceptionsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountPolicyExceptions({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(policyMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountPolicyExceptions({ label: 'In a tab' });

    await screen.findAllByText(policyMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Policy exceptions' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountPolicyExceptions({
      seed: { policies: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No exception');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPolicyExceptions({ seed: { policies: [] } });

    const words = await screen.findByText('No exception');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPolicyExceptions({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPolicyExceptions();

    expect(
      (await screen.findAllByText(policyMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountPolicyExceptions({
    seed = { policies: policyMother.list(4, { status: 'review' }) },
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
    const repository = TestBed.inject(PolicyRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PolicyExceptionsWidget);
    return repository;
  }
});
