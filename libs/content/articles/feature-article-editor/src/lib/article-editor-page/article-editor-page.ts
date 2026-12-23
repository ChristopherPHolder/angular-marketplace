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
import { ArticlePreview } from '../article-preview/article-preview';
import { FactsForm } from '../facts-form/facts-form';
import { WordsForm } from '../words-form/words-form';

/** Writes an article, and brings it online. */
@Component({
  selector: 'content-article-editor-page',
  imports: [
    Alert,
    ArticlePreview,
    Button,
    Dialog,
    FactsForm,
    Icon,
    IssueList,
    LeaveQuestion,
    LoadFailure,
    MarketLink,
    PageHeading,
    PageLayout,
    PublishPanel,
    SearchForm,
    Skeleton,
    Slot,
    Tab,
    Tabs,
    TextPipe,
    WordsForm,
  ],
  providers: [ArticleWriting],
  templateUrl: './article-editor-page.html',
  styleUrl: './article-editor-page.scss',
  host: { '(keydown)': 'press($event)' },
})
export class ArticleEditorPage {
  private readonly id = injectRouteId();
  protected readonly store = inject(ArticleStore);
  protected readonly writing = inject(ArticleWriting);
  protected readonly market = inject(MarketStore).configuration;
  private readonly navigation = inject(Navigation);
  private readonly words = viewChild(WordsForm, { read: ElementRef });

  protected readonly saved = this.store.article(() =>
    this.id() === 'new' ? undefined : this.id(),
  );
  protected readonly searchFields = computed(() => ({
    ...this.writing.words(),
    ...this.writing.facts(),
  }));
  protected readonly isShowing = signal(false);
  protected readonly block = signal<string | undefined>(undefined);
  protected readonly work = new Attempt();
  protected readonly hasJustSaved = computed(
    () => this.savedOnce() && !this.writing.isChanged(),
  );
  private readonly savedOnce = signal(false);

  constructor() {
    describePage(() => ({
      title: this.writing.isOpen()
        ? this.writing.article().title
        : 'Article editor',
      description: 'Write an article, and bring it online.',
      isPrivate: true,
    }));
    inject(UnsavedWork).watch(() => this.writing.isChanged());
    effect(() => {
      if (this.saved.hasValue()) this.writing.open(this.saved.value());
    });
    // Links from elsewhere say `new`: the list knows how to start one.
    effect(() => {
      if (this.id() === 'new') {
        void this.navigation.open('content/articles?new=yes', {
          replaceUrl: true,
        });
      }
    });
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

  /** To where something is wrong. */
  protected goTo(block: string): void {
    this.block.set(block);
    const words: HTMLElement | undefined = this.words()?.nativeElement;
    words
      ?.querySelector(`[data-block="${CSS.escape(block)}"]`)
      ?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
}
