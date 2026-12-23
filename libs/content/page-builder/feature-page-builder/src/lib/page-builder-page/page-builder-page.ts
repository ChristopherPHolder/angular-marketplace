import {
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { LeaveQuestion } from '@marketplace/core/editor/ui';
import { UnsavedWork } from '@marketplace/core/editor/util';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  Navigation,
  injectRouteId,
} from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { Icon } from '@marketplace/design-system/icon';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { Tab, Tabs } from '@marketplace/design-system/tabs';
import {
  ArticleStore,
  ArticleWriting,
} from '@marketplace/content/articles/data-access';
import {
  IssueList,
  PublishPanel,
  SearchForm,
} from '@marketplace/content/articles/ui';
import { PublishStep } from '@marketplace/content/articles/util';
import { PageBuilding } from '@marketplace/content/page-builder/data-access';
import { PageView } from '@marketplace/content/page-builder/ui';
import { SectionStart } from '@marketplace/content/page-builder/util';
import { AddSection } from '../add-section/add-section';
import { PageForm } from '../page-form/page-form';
import { SectionForm } from '../section-form/section-form';
import { SectionList } from '../section-list/section-list';

const SCREENS = [
  { value: 'phone', label: 'Phone', width: '24.375rem' },
  { value: 'tablet', label: 'Tablet', width: '48rem' },
  { value: 'desktop', label: 'Computer', width: '100%' },
] as const;

/** Builds a page out of sections, with the page itself in the middle. */
@Component({
  selector: 'content-page-builder-page',
  imports: [
    AddSection,
    Alert,
    Button,
    Dialog,
    Icon,
    IssueList,
    LeaveQuestion,
    LoadFailure,
    MarketLink,
    PageForm,
    PageHeading,
    PageLayout,
    PageView,
    PublishPanel,
    SearchForm,
    SectionForm,
    SectionList,
    SegmentedControl,
    SegmentedOption,
    Skeleton,
    Slot,
    Tab,
    Tabs,
    TextPipe,
  ],
  providers: [ArticleWriting, PageBuilding],
  templateUrl: './page-builder-page.html',
  styleUrl: './page-builder-page.scss',
  host: { '(keydown)': 'press($event)' },
})
export class PageBuilderPage {
  private readonly id = injectRouteId();
  protected readonly store = inject(ArticleStore);
  protected readonly writing = inject(ArticleWriting);
  protected readonly building = inject(PageBuilding);
  protected readonly market = inject(MarketStore).configuration;
  private readonly navigation = inject(Navigation);

  protected readonly saved = this.store.article(() =>
    this.id() === 'new' ? undefined : this.id(),
  );
  protected readonly searchFields = computed(() => ({
    ...this.writing.words(),
    ...this.writing.facts(),
  }));
  protected readonly screens = SCREENS;
  protected readonly screen = signal('desktop');
  protected readonly width = computed(
    () => SCREENS.find(({ value }) => value === this.screen())?.width,
  );
  protected readonly tab = signal('section');
  protected readonly isAdding = signal(false);
  private readonly forms = viewChild<ElementRef<HTMLElement>>('forms');
  protected readonly work = new Attempt();
  private readonly savedOnce = signal(false);
  protected readonly hasJustSaved = computed(
    () => this.savedOnce() && !this.writing.isChanged(),
  );

  constructor() {
    describePage(() => ({
      title: this.writing.isOpen()
        ? this.writing.article().title
        : 'Page builder',
      description: 'Build a page out of sections.',
      isPrivate: true,
    }));
    inject(UnsavedWork).watch(() => this.writing.isChanged());
    effect(() => {
      if (this.saved.hasValue()) this.writing.open(this.saved.value());
    });
    // Links from elsewhere say `new`: the list knows how to start one.
    effect(() => {
      if (this.id() === 'new') {
        void this.navigation.open('content/page-builder?new=yes', {
          replaceUrl: true,
        });
      }
    });
  }

  /** Whoever presses a section in the page wants to change it. */
  protected choose(section: string): void {
    this.building.choose(section);
    this.tab.set('section');
    // On a phone it is further down.
    this.forms()?.nativeElement.scrollIntoView?.({ block: 'nearest' });
  }

  protected goTo(block: string): void {
    this.building.chooseBlock(block);
    this.tab.set('section');
  }

  protected add(start: SectionStart): void {
    this.building.add(start);
    this.isAdding.set(false);
    this.tab.set('section');
  }

  protected async save(): Promise<void> {
    this.savedOnce.set(await this.work.run(() => this.writing.save()));
  }

  protected async take(step: PublishStep): Promise<void> {
    await this.work.run(() => this.writing.take(step));
  }

  protected press(event: KeyboardEvent): void {
    if (!(event.ctrlKey || event.metaKey) || event.key !== 's') return;
    event.preventDefault();
    if (this.writing.isChanged() && !this.work.isBusy()) void this.save();
  }
}
