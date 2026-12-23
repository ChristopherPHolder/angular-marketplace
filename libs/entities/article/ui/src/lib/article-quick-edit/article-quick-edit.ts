import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  ARTICLE_KIND_OPTIONS,
  ARTICLE_STAGE_OPTIONS,
  Article,
} from '@marketplace/entities/article/model';

/** The few things about one article that change often, without its whole form. */
@Component({
  selector: 'entity-article-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './article-quick-edit.html',
  styleUrl: './article-quick-edit.scss',
})
export class ArticleQuickEdit {
  readonly article = input.required<Article>();
  /** Only what was changed. */
  readonly saved = output<Partial<Article>>();

  private readonly start = computed(() => ({
    kind: this.article().kind ?? '',
    title: this.article().title ?? '',
    slug: this.article().slug ?? '',
    summary: this.article().summary ?? '',
    topic: this.article().topic ?? '',
    language: this.article().language ?? '',
    stage: this.article().stage ?? '',
    customerName: this.article().customerName ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly ARTICLE_KIND_OPTIONS = ARTICLE_KIND_OPTIONS;
  protected readonly ARTICLE_STAGE_OPTIONS = ARTICLE_STAGE_OPTIONS;

  protected set(field: string, value: unknown): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected reset(): void {
    this.draft.set({ ...this.start() });
  }

  protected save(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const all = {
      kind: draft['kind'] as Article['kind'],
      title: String(draft['title']),
      slug: String(draft['slug']),
      summary: String(draft['summary']),
      topic: String(draft['topic']),
      language: String(draft['language']),
      stage: draft['stage'] as Article['stage'],
      customerName: String(draft['customerName']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
