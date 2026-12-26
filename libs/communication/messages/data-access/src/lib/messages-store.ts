import {
  DestroyRef,
  ResourceRef,
  Service,
  inject,
  untracked,
} from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { LiveChanges } from '@marketplace/core/realtime/util';
import { Session } from '@marketplace/core/session/util';
import {
  ConversationLoader,
  ConversationRepository,
} from '@marketplace/entities/conversation/data-access';
import {
  Conversation,
  ConversationDraft,
  ConversationMessage,
} from '@marketplace/entities/conversation/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import {
  SellerLoader,
  SellerRepository,
} from '@marketplace/entities/seller/data-access';
import { Seller } from '@marketplace/entities/seller/model';

/** Buyers and sellers talking. */
@Service()
export class MessagesStore extends KindStore<Conversation, ConversationDraft> {
  protected readonly domain = 'communication/messages';
  protected readonly loader = inject(ConversationLoader);
  protected readonly repository = inject(ConversationRepository);
  protected override readonly moves = ['archived', 'open', 'blocked'] as const;
  private readonly listingsLoader = inject(ListingLoader);
  private readonly sellersLoader = inject(SellerLoader);
  private readonly listings = inject(ListingRepository);
  private readonly sellers = inject(SellerRepository);
  private readonly session = inject(Session);
  private readonly changes = inject(LiveChanges);

  /** Loads again when somebody wrote, too. */
  override list(
    request?: () => ListRequest | undefined,
  ): ResourceRef<Page<Conversation> | undefined> {
    const found = super.list(request);
    this.whenSomebodyWrites(() => found.reload());
    return found;
  }

  /** Follows what the other one writes. */
  override one(
    id: () => string | undefined,
  ): ResourceRef<Conversation | undefined> {
    const found = super.one(id);
    this.whenSomebodyWrites(() => found.reload(), id);
    return found;
  }

  /** Writes to whoever sells it. Only for people who are signed in. */
  async askSeller(listingId: string, text: string): Promise<Conversation> {
    const user = this.session.user();
    if (!user) throw new Error('Nobody is signed in');
    const { sellerId } = await this.listings.get(listingId);
    const { userId } = await this.sellers.get(sellerId);
    return this.add({
      subject: 'Question about a listing',
      kind: 'private',
      listingId,
      startedById: user.id,
      withId: userId,
      messages: [
        {
          id: '1',
          authorId: user.id,
          authorName: user.name,
          text,
          sentAt: new Date().toISOString(),
        },
      ],
    });
  }

  /** Adds one more message. The backend signs it, and keeps what was said before. */
  say(
    { id, messages }: Conversation,
    message: ConversationMessage,
  ): Promise<Conversation> {
    return this.change(id, { messages: [...messages, message] });
  }

  /** Whoever they were written to has seen all of them. */
  read({ id }: Conversation): Promise<Conversation> {
    return this.change(id, { unread: 0 });
  }

  /** What a conversation is about, or could be. */
  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }

  seller(id: () => string | undefined): ResourceRef<Seller | undefined> {
    return this.sellersLoader.one(id);
  }

  private whenSomebodyWrites(
    heard: () => void,
    only?: () => string | undefined,
  ): void {
    const stop = this.changes.listen(
      ({ kind, id }) =>
        kind === 'conversation' && (!only || untracked(only) === id),
      heard,
    );
    inject(DestroyRef).onDestroy(stop);
  }
}
