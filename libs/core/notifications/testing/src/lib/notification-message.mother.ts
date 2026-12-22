import { NotificationMessage } from '@marketplace/core/notifications/util';
import { randomId } from '@marketplace/toolkit/ids';

/** Messages the way our backend sends them. Every one has its own id. */
export const notificationMessageMother = {
  offerAccepted: (listing = 'Comet') =>
    build({
      topic: 'offer.accepted',
      text: 'Your offer for {listing} was accepted',
      values: { listing },
      tone: 'success',
      action: {
        label: 'Pay now',
        name: 'checkout.start',
        params: { offer: 'demo:7' },
      },
    }),
  outbid: (listing = 'Comet') =>
    build({
      topic: 'auction.outbid',
      text: 'Somebody bid more on {listing}',
      values: { listing },
      tone: 'warning',
    }),
  announcement: (text = 'We are closed for a day') =>
    build({ topic: 'market.announcement', text }),
};

function build(message: Omit<NotificationMessage, 'id'>): NotificationMessage {
  return { id: `message-${randomId()}`, ...message };
}
