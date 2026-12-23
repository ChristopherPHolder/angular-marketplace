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
  AlertsOnDataSeed,
  provideAlertsOnDataFakes,
} from '@marketplace/reporting/alerts-on-data/testing';
import { MutedWidget } from '../muted-widget/muted-widget';

describe(MutedWidget, () => {
  it('shows no more than the market wants', async () => {
    mountMuted({ options: { count: 2 } });

    await screen.findAllByText(notificationMother.list(1)[0].title);
    expect(screen.queryByText(notificationMother.list(3)[2].title)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountMuted({ label: 'In a tab' });

    await screen.findAllByText(notificationMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'Muted' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountMuted({ seed: { notifications: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing is muted');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMuted({ seed: { notifications: [] } });

    const words = await screen.findByText('Nothing is muted');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMuted({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountMuted();

    expect(
      (await screen.findAllByText(notificationMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountMuted({
    seed = {
      notifications: notificationMother.list(4, { status: 'archived' }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AlertsOnDataSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAlertsOnDataFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(NotificationRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MutedWidget);
    return repository;
  }
});
