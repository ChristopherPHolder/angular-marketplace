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
  PolicyCenterSeed,
  providePolicyCenterFakes,
} from '@marketplace/seller-success/policy-center/testing';
import { UnreadPoliciesWidget } from '../unread-policies-widget/unread-policies-widget';

describe(UnreadPoliciesWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountUnreadPolicies({
      seed: { policies: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing to read');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUnreadPolicies({ seed: { policies: [] } });

    const words = await screen.findByText('Nothing to read');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUnreadPolicies({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountUnreadPolicies();

    expect(
      (await screen.findAllByText(policyMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountUnreadPolicies({
    seed = { policies: policyMother.list(4, { status: 'published' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PolicyCenterSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePolicyCenterFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PolicyRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UnreadPoliciesWidget);
    return repository;
  }
});
