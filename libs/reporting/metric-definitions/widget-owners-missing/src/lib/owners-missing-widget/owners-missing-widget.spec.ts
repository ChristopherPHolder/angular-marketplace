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
  MetricDefinitionsSeed,
  provideMetricDefinitionsFakes,
} from '@marketplace/reporting/metric-definitions/testing';
import { OwnersMissingWidget } from '../owners-missing-widget/owners-missing-widget';

describe(OwnersMissingWidget, () => {
  it('shows no more than the market wants', async () => {
    mountOwnersMissing({ options: { count: 2 } });

    await screen.findAllByText(policyMother.list(1)[0].title);
    expect(screen.queryByText(policyMother.list(3)[2].title)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountOwnersMissing({ label: 'In a tab' });

    await screen.findAllByText(policyMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Definitions without owner' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountOwnersMissing({
      seed: { policies: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every definition has an owner');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOwnersMissing({ seed: { policies: [] } });

    const words = await screen.findByText('Every definition has an owner');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOwnersMissing({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOwnersMissing();

    expect(
      (await screen.findAllByText(policyMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountOwnersMissing({
    seed = {
      policies: policyMother.list(4, {
        status: 'published',
        ownerId: undefined,
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: MetricDefinitionsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideMetricDefinitionsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PolicyRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OwnersMissingWidget);
    return repository;
  }
});
