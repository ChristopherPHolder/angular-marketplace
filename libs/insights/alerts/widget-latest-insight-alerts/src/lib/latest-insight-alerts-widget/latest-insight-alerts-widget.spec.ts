import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  NotificationRepositoryFake,
  notificationMother,
} from '@marketplace/entities/notification/testing';
import {
  AlertsSeed,
  provideAlertsFakes,
} from '@marketplace/insights/alerts/testing';
import { LatestInsightAlertsOptions } from '../latest-insight-alerts-options';
import { LatestInsightAlertsSettings } from '../latest-insight-alerts-settings/latest-insight-alerts-settings';
import { LatestInsightAlertsWidget } from '../latest-insight-alerts-widget/latest-insight-alerts-widget';

describe(LatestInsightAlertsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountLatestInsightAlerts({ options: { count: 2 } });

    await screen.findAllByText(notificationMother.list(1)[0].title);
    expect(screen.queryByText(notificationMother.list(3)[2].title)).toBeNull();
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

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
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

  function mountSettings(options: Partial<LatestInsightAlertsOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<LatestInsightAlertsOptions>) => void>();
    TestBed.createComponent(LatestInsightAlertsSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
