import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { policyTitle } from '@marketplace/entities/policy/model';
import {
  PolicyRepositoryFake,
  policyMother,
} from '@marketplace/entities/policy/testing';
import {
  AuthenticationPolicySeed,
  provideAuthenticationPolicyFakes,
} from '@marketplace/identity/authentication-policy/testing';
import { SignInPoliciesPage } from '../sign-in-policies-page/sign-in-policies-page';

describe(SignInPoliciesPage, () => {
  it('shows what there is', async () => {
    const policies = policyMother.list(3, {});
    await openPage({ policies });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Sign-in policies',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(policyTitle(policies[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      policies: [
        policyMother.build({ id: 'demo:1', title: 'Lantern' }),
        policyMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ policies: policyMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const policies = policyMother.list(1, {});
    await openPage({ policies }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(PolicyRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(policyTitle(policies[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ policies: policyMother.list(2, { status: 'draft' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send for review (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(PolicyRepositoryFake)
          .getPolicies()
          .map(({ status }) => status),
      )
      .toEqual(['review', 'review']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = policyMother.list(2);
    await openPage(
      {
        policies: [
          { ...first, status: 'draft' },
          { ...second, status: 'review' },
        ],
      },
      '?status=review',
    );

    expect(
      (await screen.findAllByText(policyTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(policyTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: AuthenticationPolicySeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideAuthenticationPolicyFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: SignInPoliciesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(PolicyRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
