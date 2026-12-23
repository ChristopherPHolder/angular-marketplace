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
  TrackingSeed,
  provideTrackingFakes,
} from '@marketplace/shipping-desk/tracking/testing';
import { MessageOpensWidget } from '../message-opens-widget/message-opens-widget';

describe(MessageOpensWidget, () => {
  it('adds up what counts', async () => {
    mountMessageOpens();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountMessageOpens({
      seed: { notifications: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No messages sent');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMessageOpens({ seed: { notifications: [] } });

    const words = await screen.findByText('No messages sent');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMessageOpens({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountMessageOpens({
    seed = { notifications: notificationMother.list(4, { status: 'read' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TrackingSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTrackingFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(NotificationRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MessageOpensWidget);
    return repository;
  }
});
