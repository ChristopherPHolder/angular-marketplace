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
  InsurerPartnersSeed,
  provideInsurerPartnersFakes,
} from '@marketplace/insurance/insurer-partners/testing';
import { CapacityLeftWidget } from '../capacity-left-widget/capacity-left-widget';

const partnersInTest = [
  partnerMother.build({ id: 'demo:1', name: 'Lantern Re', commission: 40 }),
  partnerMother.build({ id: 'demo:2', name: 'Cedar Mutual', commission: 25 }),
  partnerMother.build({ id: 'demo:3', name: 'Anchor', commission: 12 }),
];

describe(CapacityLeftWidget, () => {
  it('starts with the largest', async () => {
    mountCapacityLeft();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Lantern Re');
  });

  it('disappears when there is nothing to show', async () => {
    mountCapacityLeft({
      seed: { partners: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No insurers yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCapacityLeft({ seed: { partners: [] } });

    const words = await screen.findByText('No insurers yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCapacityLeft({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountCapacityLeft({
    seed = { partners: partnersInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: InsurerPartnersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideInsurerPartnersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PartnerRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CapacityLeftWidget);
    return repository;
  }
});
