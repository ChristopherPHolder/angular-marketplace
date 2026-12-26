import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  MessagesSeed,
  provideMessagesFakes,
} from '@marketplace/communication/messages/testing';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { signOut } from '@marketplace/core/session/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ConversationRepositoryFake } from '@marketplace/entities/conversation/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { sellerMother } from '@marketplace/entities/seller/testing';
import { fakeIntersectionObserver } from '@marketplace/toolkit/testing';
import { ContactSellerWidget } from '../contact-seller-widget/contact-seller-widget';

describe(ContactSellerWidget, () => {
  it('sends the answers, and thanks for them', async () => {
    const { scrollToForm } = mountContactSeller();
    await scrollToForm();
    await screen.findByLabelText(/^Your message/);

    await fillInForm({ 'Your message': 'Is it still for sale?' });
    await userEvent.click(screen.getByRole('button', { name: 'Send message' }));

    expect(
      await screen.findByText('Your message is on its way'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('writes to whoever sells it', async () => {
    const { scrollToForm } = mountContactSeller({
      seed: {
        listings: [listingMother.build({ id: 'demo:1', sellerId: 'demo:4' })],
        sellers: [sellerMother.build({ id: 'demo:4', userId: 'demo:9' })],
        conversations: [],
      },
    });
    await scrollToForm();
    await screen.findByLabelText(/^Your message/);

    await fillInForm({ 'Your message': 'Is it still for sale?' });
    await userEvent.click(screen.getByRole('button', { name: 'Send message' }));
    await screen.findByText('Your message is on its way');

    expect(TestBed.inject(ConversationRepositoryFake).all()).toMatchObject([
      {
        listingId: 'demo:1',
        withId: 'demo:9',
        messages: [{ text: 'Is it still for sale?' }],
      },
    ]);
  });

  it('lets visitors sign in before they write', async () => {
    mountContactSeller();
    signOut();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Sign in to write a message' }),
    );

    expect(screen.queryByLabelText(/^Your message/)).toBeNull();
    await expect
      .poll(() => TestBed.inject(Router).url)
      .toBe('/wheels/sign-in?returnTo=%2F');
  });

  it('sends nothing before it has what it needs', async () => {
    const { scrollToForm } = mountContactSeller();
    await scrollToForm();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send message' }),
    );

    expect(
      await screen.findByLabelText(/^Your message/, {
        selector: '[aria-invalid="true"]',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Your message is on its way')).toBeNull();
  });

  it('opens the conversation with what others often ask', async () => {
    mountContactSeller({ design: 'chat' });

    await userEvent.click(
      await screen.findByRole('button', {
        name: /How long does delivery take/,
      }),
    );

    expect(TestBed.inject(ActionsFake).ran()).toEqual([
      {
        name: 'message.start',
        params: { listingId: 'demo:1', text: 'How long does delivery take?' },
      },
    ]);
  });

  it('needs a page that is about one', async () => {
    mountContactSeller({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountContactSeller({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: MessagesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideMessagesFakes(seed),
        provideActionsFake(),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const browser = fakeIntersectionObserver();
    onTestFinished(() => browser.restore());
    TestBed.createComponent(ContactSellerWidget);
    return {
      /** Its questions only come once somebody gets there. */
      scrollToForm: async () => {
        const place = (await screen.findByRole('status')).parentElement;
        if (place) browser.scrollTo(place);
      },
    };
  }
});
