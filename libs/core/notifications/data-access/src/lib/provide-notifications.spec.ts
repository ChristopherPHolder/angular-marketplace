import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { notificationMessageMother } from '@marketplace/core/notifications/testing';
import {
  NOTIFICATION_TOPIC,
  NotificationPreferences,
  Notifications,
} from '@marketplace/core/notifications/util';
import {
  RealtimeFake,
  provideRealtimeFake,
} from '@marketplace/core/realtime/testing';
import { signIn, signOut } from '@marketplace/core/session/testing';
import { provideNotifications } from './provide-notifications';

describe(provideNotifications, () => {
  it('passes on a message once, also when it arrives twice', async () => {
    const { send, readTexts } = await startSignedIn();
    const message = notificationMessageMother.outbid();

    send(message);
    send(message);
    send(notificationMessageMother.announcement('Open again'));

    expect(readTexts()).toEqual([
      'Somebody bid more on {listing}',
      'Open again',
    ]);
  });

  it('ignores what it does not understand', async () => {
    const { send, readTexts } = await startSignedIn();

    send(null);
    send({ id: '1', topic: 'offer.accepted' });
    send(notificationMessageMother.outbid());

    expect(readTexts()).toEqual(['Somebody bid more on {listing}']);
  });

  it('leaves nothing for the next person on this computer', async () => {
    const { send, readTexts, isListening } = await startSignedIn();
    send(notificationMessageMother.offerAccepted());
    expect(readTexts()).toHaveLength(1);

    signOut();

    await expect.poll(readTexts).toEqual([]);
    expect(isListening()).toBe(false);
  });

  it('leaves it in the inbox when somebody wants quiet', async () => {
    const { send, readPlaces } = await startSignedIn({
      pausedUntil: new Date(Date.now() + 60_000).toISOString(),
    });

    send(notificationMessageMother.outbid());

    expect(readPlaces()).toEqual(['inbox']);
  });

  async function startSignedIn(wishes: object = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideRealtimeFake(),
        provideNotifications(),
      ],
    });
    TestBed.inject(ApiClientFake).onGet(
      'markets/wheels/settings/account/preferences/notification-settings',
      wishes,
    );
    const realtime = TestBed.inject(RealtimeFake);
    const notifications = TestBed.inject(Notifications);
    const isListening = () => realtime.isHeard(NOTIFICATION_TOPIC);
    signIn();
    await expect.poll(isListening).toBe(true);
    const preferences = TestBed.inject(NotificationPreferences);
    await expect.poll(preferences.status).toBe('ready');
    return {
      isListening,
      send: (message: unknown) => realtime.emit(NOTIFICATION_TOPIC, message),
      readPlaces: () => notifications.open().map(({ show }) => show),
      readTexts: () => notifications.open().map(({ text }) => text),
    };
  }
});
