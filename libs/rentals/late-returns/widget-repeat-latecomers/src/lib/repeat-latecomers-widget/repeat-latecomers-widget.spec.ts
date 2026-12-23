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
  LateReturnsSeed,
  provideLateReturnsFakes,
} from '@marketplace/rentals/late-returns/testing';
import { RepeatLatecomersWidget } from '../repeat-latecomers-widget/repeat-latecomers-widget';

describe(RepeatLatecomersWidget, () => {
  it('shows no more than the market wants', async () => {
    mountRepeatLatecomers({ options: { count: 2 } });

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
    mountRepeatLatecomers({ label: 'In a tab' });

    await screen.findAllByText(notificationMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Reminders sent to latecomers' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountRepeatLatecomers({
      seed: { notifications: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No reminder was needed');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRepeatLatecomers({ seed: { notifications: [] } });

    const words = await screen.findByText('No reminder was needed');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRepeatLatecomers({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountRepeatLatecomers();

    expect(
      (await screen.findAllByText(notificationMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountRepeatLatecomers({
    seed = {
      notifications: notificationMother.list(4, {
        sentAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: LateReturnsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLateReturnsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(NotificationRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RepeatLatecomersWidget);
    return repository;
  }
});
