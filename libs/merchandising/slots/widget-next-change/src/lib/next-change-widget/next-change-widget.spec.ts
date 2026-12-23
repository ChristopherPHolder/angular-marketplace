import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PromotionRepositoryFake,
  promotionMother,
} from '@marketplace/entities/promotion/testing';
import {
  SlotsSeed,
  provideSlotsFakes,
} from '@marketplace/merchandising/slots/testing';
import { NextChangeWidget } from '../next-change-widget/next-change-widget';

describe(NextChangeWidget, () => {
  it('counts down to the next one', async () => {
    mountNextChange();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountNextChange({
      seed: { promotions: [] },
      options: { whenEmpty: 'say' },
    });

    expect(await screen.findByText('No change is planned')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountNextChange({
      seed: { promotions: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No change is planned');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextChange({ seed: { promotions: [] } });

    const words = await screen.findByText('No change is planned');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextChange({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountNextChange({
    seed = {
      promotions: [
        promotionMother.build({
          id: 'demo:1',
          status: 'planned',
          startsAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SlotsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSlotsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PromotionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NextChangeWidget);
    return repository;
  }
});
