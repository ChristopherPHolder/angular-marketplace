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
  PartnerRewardsSeed,
  providePartnerRewardsFakes,
} from '@marketplace/rewards/partner-rewards/testing';
import { PointsInWidget } from '../points-in-widget/points-in-widget';

const partnersInTest = [
  partnerMother.build({ id: 'demo:1', name: 'Bean Lab', orders: 320 }),
  partnerMother.build({ id: 'demo:2', name: 'Trail Club', orders: 190 }),
  partnerMother.build({ id: 'demo:3', name: 'Page Turner', orders: 60 }),
];

describe(PointsInWidget, () => {
  it('starts with the largest', async () => {
    mountPointsIn();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Bean Lab');
  });

  it('disappears when there is nothing to show', async () => {
    mountPointsIn({ seed: { partners: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No partners yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPointsIn({ seed: { partners: [] } });

    const words = await screen.findByText('No partners yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPointsIn({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountPointsIn({
    seed = { partners: partnersInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PartnerRewardsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePartnerRewardsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PartnerRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PointsInWidget);
    return repository;
  }
});
