import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  AttributeMappingSeed,
  provideAttributeMappingFakes,
} from '@marketplace/catalog-ops/attribute-mapping/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
} from '@marketplace/entities/business-rule/testing';
import { UnmappedCountWidget } from '../unmapped-count-widget/unmapped-count-widget';

describe(UnmappedCountWidget, () => {
  it('adds up what counts', async () => {
    mountUnmappedCount();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountUnmappedCount({
      seed: { businessRules: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No rule is written');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUnmappedCount({ seed: { businessRules: [] } });

    const words = await screen.findByText('No rule is written');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUnmappedCount({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountUnmappedCount({
    seed = { businessRules: businessRuleMother.list(4, { status: 'live' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AttributeMappingSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAttributeMappingFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BusinessRuleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UnmappedCountWidget);
    return repository;
  }
});
