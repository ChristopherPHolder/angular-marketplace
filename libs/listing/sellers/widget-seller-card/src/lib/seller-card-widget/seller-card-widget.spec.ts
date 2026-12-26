import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import {
  SellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import {
  SellersSeed,
  provideSellersFakes,
} from '@marketplace/listing/sellers/testing';
import { SellerCardWidget } from '../seller-card-widget/seller-card-widget';

const seller = sellerMother.build({
  id: 'demo:1',
  status: 'active',
  name: 'Harbour & Pine',
  rating: 4.8,
});
const listing = listingMother.build({ id: 'demo:2', sellerId: 'demo:1' });

describe(SellerCardWidget, () => {
  it('starts a message about this listing', async () => {
    mountSellerCard();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Write a message' }),
    );

    expect(TestBed.inject(ActionsFake).ran()).toEqual([
      {
        name: 'message.start',
        params: { sellerId: 'demo:1', listingId: 'demo:2' },
      },
    ]);
  });

  it('leads to everything about them', async () => {
    mountSellerCard({ design: 'detailed' });

    const link = await screen.findByRole('link', { name: 'Harbour & Pine' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/listing/sellers/demo:1');
  });

  it('shows the start of a number until somebody asks for all of it', async () => {
    mountSellerCard({
      design: 'contact-box',
      options: { contact: 'phone-and-whatsapp' },
      seed: withPhone('+52 999 555 0100'),
    });
    expect(await screen.findByText(/^999/)).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('+52 999 555 0100')).toBeNull();

    await userEvent.click(
      screen.getByRole('button', { name: 'Show the phone number' }),
    );

    const number = await screen.findByRole('link', {
      name: '+52 999 555 0100',
    });
    expect(number.getAttribute('href')).toBe('tel:+529995550100');
    expect(
      screen
        .getByRole('link', { name: 'Contact on WhatsApp' })
        .getAttribute('href'),
    ).toContain('https://wa.me/529995550100?text=');
  });

  it('keeps the phone number to itself unless the market wants it', async () => {
    mountSellerCard({ seed: withPhone('+52 999 555 0100') });

    await screen.findByRole('link', { name: 'Harbour & Pine' });
    expect(
      screen.queryByRole('button', { name: 'Show the phone number' }),
    ).toBeNull();
    expect(
      screen.queryByRole('link', { name: 'Contact on WhatsApp' }),
    ).toBeNull();
  });

  it.each(['detailed', 'banner'])(
    'shows the number once somebody asks, as “%s”',
    async (design) => {
      mountSellerCard({
        design,
        seed: withPhone('+52 999 555 0100'),
        options: { contact: 'phone' },
      });

      const button = await screen.findByRole('button', {
        name: 'Show the phone number',
      });
      expect(screen.queryByText('+52 999 555 0100')).toBeNull();
      await userEvent.click(button);

      const number = await screen.findByRole('link', {
        name: '+52 999 555 0100',
      });
      expect(number.getAttribute('href')).toBe('tel:+529995550100');
      expect(
        screen.queryByRole('link', { name: 'Contact on WhatsApp' }),
      ).toBeNull();
    },
  );

  it('begins a WhatsApp message about this listing', async () => {
    mountSellerCard({
      seed: withPhone('999 555 0100'),
      options: {
        contact: 'phone-and-whatsapp',
        callingCode: '52',
        greeting: 'Hello, is it still there?',
      },
    });

    const link = await screen.findByRole<HTMLAnchorElement>('link', {
      name: 'Contact on WhatsApp',
    });
    const { host, pathname, searchParams } = new URL(link.href);
    expect(host + pathname).toBe('wa.me/529995550100');
    expect(searchParams.get('text')).toContain(
      `Hello, is it still there? ${listing.title}`,
    );
  });

  it('offers no WhatsApp to a seller who takes no chats', async () => {
    mountSellerCard({
      seed: {
        listings: [listing],
        sellers: [
          { ...seller, contactPhone: '+52 999 555 0100', contactByChat: false },
        ],
      },
      options: { contact: 'phone-and-whatsapp' },
    });

    await screen.findByRole('button', { name: 'Show the phone number' });
    expect(
      screen.queryByRole('link', { name: 'Contact on WhatsApp' }),
    ).toBeNull();
  });

  it('offers no WhatsApp for a number from an unknown country', async () => {
    mountSellerCard({
      seed: withPhone('999 555 0100'),
      options: { contact: 'phone-and-whatsapp' },
    });

    await screen.findByRole('button', { name: 'Show the phone number' });
    expect(
      screen.queryByRole('link', { name: 'Contact on WhatsApp' }),
    ).toBeNull();
  });

  it('takes a letter from somebody without an account', async () => {
    mountSellerCard({ design: 'contact-box', options: { letters: true } });
    const api = TestBed.inject(ApiClientFake);
    api.onPost('markets/wheels/areas/selling/shops/demo%3A1/letters', {});

    await userEvent.click(await screen.findByRole('button', { name: 'Email' }));
    await fillInForm({
      'Your name': 'Rune',
      'E-mail address': 'rune@mail.invalid',
      'Your message': 'Is it still there?',
    });
    await userEvent.click(screen.getByRole('button', { name: 'Send message' }));

    await screen.findByText('Your message is on its way');
    expect(api.writes.at(-1)?.body).toMatchObject({
      name: 'Rune',
      listingId: 'demo:2',
      text: 'Is it still there?',
    });
  });

  it('has the privacy policy accepted first where a market wants that', async () => {
    mountSellerCard({
      design: 'form',
      context: { sellerId: 'demo:1' },
      options: { privacyAt: 'help/privacy' },
    });
    const api = TestBed.inject(ApiClientFake);
    api.onPost('markets/wheels/areas/selling/shops/demo%3A1/letters', {});
    const letter = {
      'Your name': 'Rune',
      'E-mail address': 'rune@mail.invalid',
      'Your message': 'Do you have more of these?',
    };

    await screen.findByRole('heading', { name: 'Contact' });
    await fillInForm(letter);
    await userEvent.click(screen.getByRole('button', { name: 'Send message' }));
    await screen.findByText('Some answers need another look');
    expect(api.writes).toEqual([]);
    expect(
      screen.getByRole('link', { name: 'privacy policy' }).getAttribute('href'),
    ).toBe('/wheels/help/privacy');

    await fillInForm({ 'I accept the privacy policy': true });
    await userEvent.click(screen.getByRole('button', { name: 'Send message' }));

    await screen.findByText('Your message is on its way');
  });

  it('has the form right on their own page', async () => {
    mountSellerCard({ design: 'form', context: { sellerId: 'demo:1' } });
    const api = TestBed.inject(ApiClientFake);
    api.onPost('markets/wheels/areas/selling/shops/demo%3A1/letters', {});

    await screen.findByRole('heading', { name: 'Contact' });
    await fillInForm({
      'Your name': 'Rune',
      'E-mail address': 'rune@mail.invalid',
      'Your message': 'Do you have more of these?',
    });
    await userEvent.click(screen.getByRole('button', { name: 'Send message' }));

    await screen.findByText('Your message is on its way');
    expect(api.writes.at(-1)?.body).toMatchObject({
      text: 'Do you have more of these?',
    });
  });

  it('is the title of their own page, and a link everywhere else', async () => {
    mountSellerCard({ design: 'centred', context: { sellerId: 'demo:1' } });

    expect(
      await screen.findByRole('heading', { name: 'Harbour & Pine', level: 1 }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('link', { name: 'Harbour & Pine' })).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountSellerCard({ context: {} });

    expect(
      await screen.findByText('Open a listing to see who sells it'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSellerCard({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['detailed', 'banner', 'centred', 'contact-box'])(
    'says what matters as “%s”',
    async (design) => {
      mountSellerCard({ design });

      expect(
        (await screen.findAllByText('Harbour & Pine')).length,
      ).toBeGreaterThan(0);
    },
  );

  const withPhone = (contactPhone: string): SellersSeed => ({
    listings: [listing],
    sellers: [{ ...seller, contactPhone }],
  });

  function mountSellerCard({
    seed = { listings: [listing], sellers: [seller] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SellersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:2' }, ...placed }),
        provideSellersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
        provideActionsFake(),
      ],
    });
    const repository = TestBed.inject(SellerRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SellerCardWidget);
    return repository;
  }
});
