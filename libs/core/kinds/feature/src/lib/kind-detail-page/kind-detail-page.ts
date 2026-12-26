import { NgComponentOutlet } from '@angular/common';
import { Component, Signal, computed } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  KindCollection,
  KindHighlight,
  KindInspector,
  KindLabel,
  ThingsPipe,
} from '@marketplace/core/kinds/ui';
import {
  Thing,
  camelName,
  fieldNamed,
  firstPicture,
  headingOf,
  pictureField,
  valueOf,
} from '@marketplace/core/kinds/util';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Image } from '@marketplace/design-system/image';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SharedPicture } from '@marketplace/interactions/changing-page';
import { KindFacts } from '../kind-facts/kind-facts';
import { KindStory } from '../kind-story/kind-story';
import { findsOf, injectOpenPage, listsOf, viewsOf } from '../open-page';
import { DetailPage } from '../pages';

/** Everything about one thing, what can be done with it, and others like it. */
@Component({
  selector: 'core-kind-detail-page',
  imports: [
    ActionsMenu,
    Alert,
    Image,
    KindCollection,
    KindFacts,
    KindHighlight,
    KindInspector,
    KindLabel,
    KindStory,
    LoadFailure,
    LoadingState,
    Moments,
    MoneyPipe,
    NextSteps,
    NgComponentOutlet,
    PageLayout,
    RecordHeading,
    SharedPicture,
    Slot,
    TextPipe,
    ThingsPipe,
  ],
  templateUrl: './kind-detail-page.html',
  styleUrl: './kind-detail-page.scss',
})
export class KindDetailPage {
  protected readonly open = injectOpenPage<DetailPage>();
  private readonly store = this.open.store;
  private readonly page = this.open.page;
  private readonly isOwn = !this.page.one;

  protected readonly views = viewsOf(this.page, this.open.about);
  protected readonly kind = this.views.kind;
  protected readonly look = this.kind.look;
  protected readonly isStaff = this.open.about.access === 'permission';
  protected readonly heading = headingOf(this.views);
  protected readonly amount = fieldNamed(this.kind, this.look.amount);
  protected readonly fallback = this.views.hasWidgets ? 'default' : 'always';
  /** Next to large pictures there is room for one column, which has both. */
  protected readonly factsSlot = this.views.page?.media ? 'summary' : 'side';

  protected readonly id = injectRouteId();
  protected readonly one = findsOf(this.store, this.page.one)(this.id);
  protected readonly shown = computed((): Thing | undefined =>
    this.one.hasValue() ? this.one.value() : undefined,
  );
  protected readonly actions = computed(() =>
    (this.open.about.actions ?? []).filter(
      ({ onlyWhen }) =>
        !onlyWhen || onlyWhen.includes(String(this.shown()?.status)),
    ),
  );
  /** For blocks and actions about it: `{ vehicleId: 'demo:4' }`. */
  protected readonly context = computed(() => ({
    [`${camelName(this.kind)}Id`]: this.id(),
  }));
  /** For the parts a kind has of its own, which take it by its name. */
  protected readonly inputs = computed(() => ({
    [camelName(this.kind)]: this.shown(),
  }));

  /** What everybody may know about when things happened. One date is no history. */
  private readonly dates = this.kind.fields.filter(
    ({ kind, isInternal }) => kind === 'date' && (this.isStaff || !isInternal),
  );
  protected readonly hasHistory =
    this.dates.filter(({ optional }) => this.open.isPrivate || !optional)
      .length > 1;
  protected readonly moments = computed(() => {
    const one = this.shown();
    return this.dates.map(({ label, name }) => ({
      label,
      at: one && (valueOf(one, name) as string | undefined),
    }));
  });

  private readonly image = fieldNamed(this.kind, this.look.image);
  private readonly avatar = fieldNamed(this.kind, this.look.avatar);
  protected readonly picture = computed(() => this.pictureIn(this.image));
  protected readonly mark = computed(() => this.pictureIn(this.avatar));

  private readonly related = this.page.related ?? this.page;
  protected readonly relatedViews = viewsOf(this.related, this.open.about);
  protected readonly relatedLink = this.open.linkFor(this.relatedViews);
  protected readonly isMoreOfIt = this.relatedViews.kind === this.kind;
  /** The field that says which ones belong to it. Without it, some others will do. */
  protected readonly naming = this.kind.fields.find(
    ({ to }) => to !== undefined && to === this.relatedViews.kind.name,
  );
  private readonly around = this.loadAround();
  protected readonly others = computed(() =>
    this.around().filter(({ id }) => !this.isMoreOfIt || id !== this.id()),
  );

  protected readonly steps = computed(() => {
    const one = this.shown();
    return one && this.isOwn && this.open.canManage()
      ? (this.store.steps?.(one) ?? [])
      : [];
  });
  /** Only the store of what a domain is about can change it. */
  protected readonly canEdit = computed(
    () => this.isOwn && Boolean(this.store.change) && this.open.canManage(),
  );
  protected readonly work = new Attempt();

  constructor() {
    const text = this.kind.fields.find(({ kind }) => kind === 'long-text');
    const pictured = pictureField(this.kind);
    describePage(() => {
      const one = this.shown();
      return {
        title: one ? this.kind.titleOf(one) : this.open.title,
        description:
          one && text && (valueOf(one, text.name) as string | undefined),
        ...(this.open.isPrivate
          ? { isPrivate: true }
          : { image: one && firstPicture(one, pictured)?.src }),
      };
    });
  }

  protected move(status: string): Promise<void> {
    return this.replace(async (one) => this.store.move?.(one, status));
  }

  protected save(changes: Partial<Thing>): Promise<void> {
    return this.replace(async ({ id }) => this.store.change?.(id, changes));
  }

  private async replace(
    does: (one: Thing) => Promise<Thing | undefined>,
  ): Promise<void> {
    const one = this.shown();
    if (one) await this.work.run(async () => this.one.set(await does(one)));
  }

  /** What it names itself, or the first few. */
  private loadAround(): Signal<readonly Thing[]> {
    const lists = listsOf(this.store, this.related.all);
    const { naming } = this;
    if (naming && lists.some) {
      const named = lists.some(() => {
        const one = this.shown();
        return one && [valueOf(one, naming.name) ?? []].flat().map(String);
      });
      return computed(() => (named.hasValue() ? named.value() : []));
    }
    const page = lists(() => ({ pageSize: this.isMoreOfIt ? 5 : 4 }));
    return computed(() => (page.hasValue() ? page.value().items : []));
  }

  private pictureIn(field: ReturnType<typeof pictureField>) {
    const one = this.shown();
    return one && firstPicture(one, field);
  }
}
