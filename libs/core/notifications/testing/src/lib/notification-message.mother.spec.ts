import { TestBed } from '@angular/core/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { notificationMessageMother } from './notification-message.mother';

describe('notificationMessageMother', () => {
  it('makes messages that can be pushed, each with its own id', () => {
    const accepted = notificationMessageMother.offerAccepted('Pegasus');
    const announcement = notificationMessageMother.announcement();
    const notifications = TestBed.inject(Notifications);

    notifications.push(accepted);

    expect(notifications.about('offer.accepted')()).toEqual([
      expect.objectContaining({ values: { listing: 'Pegasus' } }),
    ]);
    expect(accepted.id).not.toBe(announcement.id);
  });
});
