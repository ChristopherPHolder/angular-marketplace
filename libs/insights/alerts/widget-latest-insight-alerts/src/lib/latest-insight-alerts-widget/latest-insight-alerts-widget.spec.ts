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
  AlertsSeed,
  provideAlertsFakes,
} from '@marketplace/insights/alerts/testing';
import { LatestInsightAlertsWidget } from '../latest-insight-alerts-widget/latest-insight-alerts-widget';

describe(LatestInsightAlertsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountLatestInsightAlerts({ options: { count: 2 } });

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
    mountLatestInsightAlerts({ label: 'In a tab' });

    await screen.findAllByText(notificationMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Something changed' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountLatestInsightAlerts({
      seed: { notifications: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText(
      'Nothing unusual. We tell you when something is',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLatestInsightAlerts({ seed: { notifications: [] } });

    const words = await screen.findByText(
      'Nothing unusual. We tell you when something is',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLatestInsightAlerts({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountLatestInsightAlerts();

    expect(
      (await screen.findAllByText(notificationMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountLatestInsightAlerts({
    seed = {
      notifications: notificationMother.list(4, {
        sentAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AlertsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAlertsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(NotificationRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LatestInsightAlertsWidget);
    return repository;
  }
});
