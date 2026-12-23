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
import { MutedByRuleWidget } from '../muted-by-rule-widget/muted-by-rule-widget';

describe(MutedByRuleWidget, () => {
  it('shows no more than the market wants', async () => {
    mountMutedByRule({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(notificationMother.list(4).map((one) => one.title)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountMutedByRule({ label: 'In a tab' });

    await screen.findAllByText(notificationMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Held back messages' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountMutedByRule({
      seed: { notifications: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing was muted');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMutedByRule({ seed: { notifications: [] } });

    const words = await screen.findByText('Nothing was muted');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMutedByRule({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountMutedByRule();

    expect(
      (await screen.findAllByText(notificationMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountMutedByRule({
    seed = {
      notifications: notificationMother.list(4, {
        status: 'archived',
        sentAt: '2026-03-02T10:00:00Z',
      }),
    },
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
    TestBed.createComponent(MutedByRuleWidget);
    return repository;
  }
});
