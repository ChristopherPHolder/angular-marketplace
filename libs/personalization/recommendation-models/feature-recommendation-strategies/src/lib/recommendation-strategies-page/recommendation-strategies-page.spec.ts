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
  RecommendationModelsSeed,
  provideRecommendationModelsFakes,
} from '@marketplace/personalization/recommendation-models/testing';
import { RecommendationStrategiesPage } from '../recommendation-strategies-page/recommendation-strategies-page';

describe(RecommendationStrategiesPage, () => {
  it('shows what there is', async () => {
    const businessRules = businessRuleMother.list(3, {});
    await openPage({ businessRules });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Recommendation strategies',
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
      await screen.findByRole('button', { name: 'Try it out (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(BusinessRuleRepositoryFake)
          .getBusinessRules()
          .map(({ status }) => status),
      )
      .toEqual(['testing', 'testing']);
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
    seed: RecommendationModelsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideRecommendationModelsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: RecommendationStrategiesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(BusinessRuleRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
