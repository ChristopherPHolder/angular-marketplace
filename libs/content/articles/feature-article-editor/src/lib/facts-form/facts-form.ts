import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';
import { Switch } from '@marketplace/design-system/switch';
import { TagInput } from '@marketplace/design-system/tag-input';
import {
  ARTICLE_KIND_OPTIONS,
  ArticleFigure,
  ArticleKind,
} from '@marketplace/entities/article/model';
import {
  ArticleStore,
  ArticleWriting,
} from '@marketplace/content/articles/data-access';
import { slugFor } from '@marketplace/content/articles/util';

/** More of them, and nobody remembers any. */
const MOST_FIGURES = 4;

/** What kind of article it is, where it belongs, and at which address it is. */
@Component({
  selector: 'content-facts-form',
  imports: [Button, FormField, Icon, Input, Select, Switch, TagInput, TextPipe],
  templateUrl: './facts-form.html',
  styleUrl: './facts-form.scss',
})
export class FactsForm {
  protected readonly writing = inject(ArticleWriting);
  private readonly store = inject(ArticleStore);
  private readonly allTopics = this.store.topics();

  protected readonly topics = computed(() =>
    this.allTopics.hasValue() ? this.allTopics.value() : [],
  );
  protected readonly isFixed = computed(
    () => !this.store.canWrite(this.writing.article().kind),
  );
  /** Social posts have their own fields, and their own page. */
  protected readonly kinds = ARTICLE_KIND_OPTIONS.filter(
    ({ value }) => value !== 'social',
  );
  protected readonly hasMoved = computed(
    () =>
      this.writing.article().status === 'published' &&
      this.writing.facts().slug !== this.writing.article().slug,
  );
  protected readonly canAddFigure = computed(
    () => this.writing.facts().figures.length < MOST_FIGURES,
  );

  protected chooseKind(kind: string): void {
    this.writing.describe({ kind: kind as ArticleKind });
  }

  protected writeSlug(text: string): void {
    this.writing.describe({ slug: text.trim() });
  }

  protected takeFromTitle(): void {
    const { language } = this.writing.article();
    this.writing.describe({
      slug: slugFor(this.writing.words().title, language),
    });
  }

  protected addFigure(): void {
    this.setFigures([
      ...this.writing.facts().figures,
      { value: '', label: '' },
    ]);
  }

  protected writeFigure(at: number, change: Partial<ArticleFigure>): void {
    this.setFigures(
      this.writing
        .facts()
        .figures.map((figure, index) =>
          index === at ? { ...figure, ...change } : figure,
        ),
    );
  }

  protected removeFigure(at: number): void {
    this.setFigures(
      this.writing.facts().figures.filter((_, index) => index !== at),
    );
  }

  private setFigures(figures: readonly ArticleFigure[]): void {
    this.writing.describe({ figures });
  }
}
