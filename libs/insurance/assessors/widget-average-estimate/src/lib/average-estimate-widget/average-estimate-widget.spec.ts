import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PartnerRepositoryFake,
  partnerMother,
} from '@marketplace/entities/partner/testing';
import {
  AssessorsSeed,
  provideAssessorsFakes,
} from '@marketplace/insurance/assessors/testing';
import { AverageEstimateWidget } from '../average-estimate-widget/average-estimate-widget';

const partnersInTest = [
  partnerMother.build({ id: 'demo:1', name: 'Harbour Survey', orders: 61 }),
  partnerMother.build({ id: 'demo:2', name: 'Northfield', orders: 38 }),
  partnerMother.build({ id: 'demo:3', name: 'Vale and Sons', orders: 17 }),
];

describe(AverageEstimateWidget, () => {
  it('starts with the largest', async () => {
    mountAverageEstimate();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Harbour Survey');
  });

  it('disappears when there is nothing to show', async () => {
    mountAverageEstimate({
      seed: { partners: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No assessors yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAverageEstimate({ seed: { partners: [] } });

    const words = await screen.findByText('No assessors yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAverageEstimate({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountAverageEstimate({
    seed = { partners: partnersInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AssessorsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAssessorsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PartnerRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(AverageEstimateWidget);
    return repository;
  }
});
