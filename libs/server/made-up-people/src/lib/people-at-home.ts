import { DateTime, Effect } from 'effect';
import type {
  Conversation,
  ConversationMessage,
} from '@marketplace/entities/conversation/model';
import type { Offer } from '@marketplace/entities/offer/model';
import type { SourceError } from '@marketplace/core/sources/util';
import type { EntityChange } from '@marketplace/server/open-market';
import type { Item, OpenMarket } from '@marketplace/server/open-market';
import { buyerAnswer, sayAmount, sellerAnswer } from './answers';
import { listingOf, ownerOf } from './others-looking';
import { roundPrice } from './round-prices';
import type { Stage } from './stage';
import { understand } from './understand';
import { TO_OFFERS, fill } from './words';

/** From here on, a seller takes it. Below the second one, there is nothing to talk about. */
const GOOD_ENOUGH = 0.92;
const TOO_LITTLE = 0.6;
/** Somebody reads, thinks and types. */
const READS: readonly [number, number] = [1, 2.2];
const LETTERS_A_SECOND = 45;

/**
 * Whoever a visitor writes to, or makes an offer. They only answer for people
 * who aren't here: with a second browser, a real person can do it.
 */
export function makePeopleAtHome(stage: Stage) {
  const say = Effect.fnUntraced(function* (
    market: OpenMarket,
    id: string,
    person: Item,
    text: string,
  ) {
    const [found] = yield* market.data.find('conversation', [id]);
    if (!found) return;
    const { messages, unread } = found as unknown as Conversation;
    const message: ConversationMessage = {
      id: `${messages.length + 1}`,
      authorId: person.id,
      authorName: String(person['name']),
      text,
      sentAt: DateTime.formatIso(yield* DateTime.now),
    };
    const isSecond = messages.at(-1)?.authorId === person.id;
    yield* stage.change(
      market,
      'conversation',
      found,
      {
        messages: [...messages, message],
        unread: isSecond ? unread + 1 : 1,
      },
      person,
    );
  });

  /** The other side sees that something is coming, for as long as it takes to write it. */
  const type = Effect.fnUntraced(function* (
    market: OpenMarket,
    conversation: Conversation,
    person: Item,
    text: string,
    /** What they do in the same moment. With `false` there is nothing to say any more. */
    act: Effect.Effect<boolean, SourceError> = Effect.succeed(true),
  ) {
    const listener = otherThan(person.id, conversation);
    yield* stage.hub.send(listener, market.name, 'message.typing', {
      conversationId: conversation.id,
      name: person['name'],
    });
    yield* stage.later(
      `answer in ${conversation.id} of ${market.name}`,
      Math.min(6, 1.5 + text.length / LETTERS_A_SECOND),
      Effect.gen(function* () {
        if (yield* act) yield* say(market, conversation.id, person, text);
      }),
    );
  });

  const answer = Effect.fnUntraced(function* (
    market: OpenMarket,
    id: string,
    person: Item,
  ) {
    const [found] = yield* market.data.find('conversation', [id]);
    const conversation = found as unknown as Conversation | undefined;
    if (conversation?.status !== 'open') return;
    const last = conversation.messages.findLastIndex(
      ({ authorId }) => authorId === person.id,
    );
    const asked = conversation.messages.slice(last + 1);
    if (!asked.length) return;
    const { name, language } = yield* market.configuration;
    const facts = {
      conversation,
      asked,
      listing: yield* listingOf(market, conversation.listingId),
      market: { name, language },
    };
    const text =
      person.id === conversation.startedById
        ? buyerAnswer(facts)
        : sellerAnswer(facts);
    // Whoever thinks about an answer has read it.
    if (conversation.unread) {
      yield* stage.change(market, 'conversation', found, { unread: 0 }, person);
    }
    if (text) yield* type(market, conversation, person, text);
  });

  /** The two may talk about this already. Then the answer belongs there as well. */
  const conversationAbout = Effect.fnUntraced(function* (
    market: OpenMarket,
    { id, buyerId, listingId }: Offer,
  ) {
    const all = (yield* market.data.all('conversation', {
      filters: { startedById: buyerId, listingId },
    })) as readonly unknown[] as readonly Conversation[];
    return all.find(({ messages }) =>
      messages.some(({ offerId }) => offerId === id),
    );
  });

  const answerOffer = Effect.fnUntraced(function* (
    market: OpenMarket,
    id: string,
    owner: Item,
  ) {
    const [item] = yield* market.data.find('offer', [id]);
    const offer = item as unknown as Offer | undefined;
    if (offer?.status !== 'open') return;
    const { amount, askingPrice } = offer;
    const share = askingPrice.amount ? amount.amount / askingPrice.amount : 1;
    const closer = yield* stage.between(0.4, 0.65);
    const counterAmount = roundPrice({
      ...amount,
      amount: amount.amount + (askingPrice.amount - amount.amount) * closer,
    });
    const status =
      share >= GOOD_ENOUGH || counterAmount.amount <= amount.amount
        ? 'accepted'
        : share >= TOO_LITTLE
          ? 'countered'
          : 'declined';
    const decide = Effect.gen(function* () {
      const [now] = yield* market.data.find('offer', [id]);
      if (now?.['status'] !== 'open') return false;
      yield* stage.change(
        market,
        'offer',
        now,
        { status, ...(status === 'countered' && { counterAmount }) },
        owner,
      );
      return true;
    });
    const talk = yield* conversationAbout(market, offer);
    if (!talk) return void (yield* decide);
    const { language } = understand(
      talk.messages.map(({ text }) => text).join(' '),
      (yield* market.configuration).language,
    );
    const value = sayAmount(
      status === 'countered' ? counterAmount : amount,
      language,
    );
    const text = fill(TO_OFFERS[status], language, { amount: value });
    yield* type(market, talk, owner, text, decide);
  });

  const answerCounter = Effect.fnUntraced(function* (
    market: OpenMarket,
    id: string,
    buyer: Item,
  ) {
    const [item] = yield* market.data.find('offer', [id]);
    const offer = item as unknown as Offer | undefined;
    if (offer?.status !== 'countered') return;
    const { amount, counterAmount = amount } = offer;
    const most = amount.amount * (yield* stage.between(1.08, 1.3));
    const status = counterAmount.amount <= most ? 'accepted' : 'declined';
    yield* stage.change(market, 'offer', item, { status }, buyer);
  });

  return {
    /** Something new in a conversation. They answer all that was said since their last word. */
    hearMessage: Effect.fnUntraced(function* ({
      market,
      item,
      before,
    }: EntityChange) {
      const conversation = item as unknown as Conversation;
      const said = conversation.messages.at(-1);
      const then = (before?.['messages'] ?? []) as readonly unknown[];
      if (conversation.kind !== 'private' || !said) return;
      if (conversation.messages.length <= then.length || said.offerId) return;
      const person = yield* stage.standInFor(
        market,
        otherThan(said.authorId, conversation),
      );
      if (!person) return;
      yield* stage.later(
        `answer in ${conversation.id} of ${market.name}`,
        yield* stage.between(...READS),
        answer(market, conversation.id, person),
      );
    }),
    /** A new offer, or what the seller asks for instead. */
    hearOffer: Effect.fnUntraced(function* ({
      market,
      item,
      before,
    }: EntityChange) {
      const offer = item as unknown as Offer;
      if (offer.status === before?.['status']) return;
      if (!before) {
        const owner = yield* stage.standInFor(
          market,
          yield* ownerOf(market, offer),
        );
        if (!owner) return;
        yield* stage.later(
          `answer offer ${offer.id} of ${market.name}`,
          yield* stage.between(4, 7),
          answerOffer(market, offer.id, owner),
        );
      } else if (offer.status === 'countered') {
        const buyer = yield* stage.standInFor(market, offer.buyerId);
        if (!buyer) return;
        yield* stage.later(
          `answer counter-offer ${offer.id} of ${market.name}`,
          yield* stage.between(6, 12),
          answerCounter(market, offer.id, buyer),
        );
      }
    }),
  };
}

function otherThan(
  id: string,
  { startedById, withId }: Pick<Conversation, 'startedById' | 'withId'>,
): string {
  return id === withId ? startedById : withId;
}
