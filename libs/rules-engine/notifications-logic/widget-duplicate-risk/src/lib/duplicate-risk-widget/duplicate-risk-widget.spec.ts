import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  NotificationRepositoryFake,
  notificationMother,
} from '@marketplace/entities/notification/testing';
import {
  NotificationsLogicSeed,
  provideNotificationsLogicFakes,
} from '@marketplace/rules-engine/notifications-logic/testing';
import { DuplicateRiskWidget } from '../duplicate-risk-widget/duplicate-risk-widget';

describe(DuplicateRiskWidget, () => {
  it('names the groups and what they come to', async () => {
    mountDuplicateRisk();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountDuplicateRisk({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountDuplicateRisk({
      seed: { notifications: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No messages yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDuplicateRisk({ seed: { notifications: [] } });

    const words = await screen.findByText('No messages yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDuplicateRisk({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountDuplicateRisk({
    seed = { notifications: notificationMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: NotificationsLogicSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideNotificationsLogicFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(NotificationRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DuplicateRiskWidget);
    return repository;
  }
});
