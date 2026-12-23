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
import { businessRuleTitle } from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
} from '@marketplace/entities/business-rule/testing';
import {
  LowImpactDeliverySeed,
  provideLowImpactDeliveryFakes,
} from '@marketplace/sustainability/low-impact-delivery/testing';
import { GreenDeliveryOptionsPage } from '../green-delivery-options-page/green-delivery-options-page';

describe(GreenDeliveryOptionsPage, () => {
  it('shows what there is', async () => {
    const businessRules = businessRuleMother.list(3, {});
    await openPage({ businessRules });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Green delivery options',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(businessRuleTitle(businessRules[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      businessRules: [
        businessRuleMother.build({ id: 'demo:1', name: 'Lantern' }),
        businessRuleMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { businessRules: businessRuleMother.list(2, {}) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const businessRules = businessRuleMother.list(1, {});
    await openPage({ businessRules }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(BusinessRuleRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(businessRuleTitle(businessRules[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      businessRules: businessRuleMother.list(2, { status: 'draft' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Switch off (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(BusinessRuleRepositoryFake)
          .getBusinessRules()
          .map(({ status }) => status),
      )
      .toEqual(['off', 'off']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = businessRuleMother.list(2);
    await openPage(
      {
        businessRules: [
          { ...first, status: 'draft' },
          { ...second, status: 'testing' },
        ],
      },
      '?status=testing',
    );

    expect(
      (await screen.findAllByText(businessRuleTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(businessRuleTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: LowImpactDeliverySeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideLowImpactDeliveryFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: GreenDeliveryOptionsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(BusinessRuleRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
