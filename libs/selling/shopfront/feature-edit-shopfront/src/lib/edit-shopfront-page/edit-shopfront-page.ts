import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  PageHeading,
  PageLayout,
  PageSection,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty } from '@marketplace/core/tables/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Switch } from '@marketplace/design-system/switch';
import { TagInput } from '@marketplace/design-system/tag-input';
import { Textarea } from '@marketplace/design-system/textarea';
import { ShopfrontStore } from '@marketplace/selling/shopfront/data-access';
import {
  ShopfrontAnswers,
  shopfrontAnswers,
  shopfrontChanges,
  shopfrontGaps,
} from '@marketplace/selling/shopfront/util';
import { ShopPicture } from '../shop-picture/shop-picture';
import { ShopWindow } from '../shop-window/shop-window';
import { ShopfrontPreview } from '../shopfront-preview/shopfront-preview';

/** How a shop looks to buyers, changed beside a picture of it. */
@Component({
  selector: 'selling-edit-shopfront-page',
  imports: [
    Alert,
    Button,
    ErrorMessage,
    FormField,
    Input,
    ListEmpty,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    PageSection,
    ShopPicture,
    ShopWindow,
    ShopfrontPreview,
    Slot,
    Switch,
    TagInput,
    TextPipe,
    Textarea,
  ],
  templateUrl: './edit-shopfront-page.html',
  styleUrl: './edit-shopfront-page.scss',
})
export class EditShopfrontPage {
  private readonly store = inject(ShopfrontStore);
  private readonly permissions = inject(Permissions);

  protected readonly canManage = computed(() =>
    this.permissions.can('selling.shopfront.manage'),
  );
  protected readonly own = this.store.own();
  protected readonly seller = computed(() =>
    this.own.hasValue() ? this.own.value().items.at(0) : undefined,
  );
  private readonly saved = computed(() => {
    const seller = this.seller();
    return seller && shopfrontAnswers(seller);
  });
  protected readonly answers = linkedSignal(() => this.saved());
  private readonly changes = computed(() => {
    const [before, after] = [this.saved(), this.answers()];
    return before && after ? shopfrontChanges(before, after) : {};
  });
  protected readonly hasChanged = computed(
    () => Object.keys(this.changes()).length > 0,
  );
  protected readonly gaps = computed(() => {
    const answers = this.answers();
    return answers ? shopfrontGaps(answers) : [];
  });

  protected readonly text = signal('');
  protected readonly listings = this.store.listings(() => ({
    text: this.text(),
    sort: '-favorites',
    filters: { status: 'live' },
    pageSize: 24,
  }));
  private readonly featured = this.store.featured(
    () => this.answers()?.featuredIds ?? [],
  );
  protected readonly inWindow = computed(() =>
    this.featured.hasValue() ? this.featured.value() : [],
  );

  protected readonly work = new Attempt();
  protected readonly isSaved = signal(false);

  constructor() {
    describePage(() => ({ title: 'Edit shopfront', isPrivate: true }));
  }

  protected set(changes: Partial<ShopfrontAnswers>): void {
    this.isSaved.set(false);
    this.answers.update((answers) => answers && { ...answers, ...changes });
  }

  protected async save(id: string): Promise<void> {
    const isDone = await this.work.run(() =>
      this.store.save(id, this.changes()),
    );
    this.isSaved.set(isDone);
  }

  /** Takes effect at once: somebody leaving for a holiday doesn't look for a save button. */
  protected async close(id: string, isAway: boolean): Promise<void> {
    await this.work.run(() =>
      this.store.save(id, { status: isAway ? 'away' : 'active' }),
    );
  }
}
