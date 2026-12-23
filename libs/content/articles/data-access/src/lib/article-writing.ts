import { Service, computed, inject, signal } from '@angular/core';
import {
  Article,
  ArticleWords,
  articleToEdit,
} from '@marketplace/entities/article/model';
import {
  checkArticle,
  PublishStep,
  lengthOf,
} from '@marketplace/content/articles/util';
import { ArticleStore } from './article-store';

const FACTS = [
  'kind',
  'topic',
  'tags',
  'slug',
  'unlisted',
  'customerName',
  'figures',
  'searchTitle',
  'searchDescription',
  'keyword',
] as const;

/** What is about an article rather than in it. */
export type ArticleFacts = Pick<Article, (typeof FACTS)[number]>;

/** One article while somebody works on it: what they wrote, and what is saved. */
@Service({ autoProvided: false })
export class ArticleWriting {
  private readonly store = inject(ArticleStore);
  private readonly saved = signal<Article | undefined>(undefined);
  private readonly newWords = signal<Partial<ArticleWords>>({});
  private readonly newFacts = signal<Partial<ArticleFacts>>({});

  /** As it is saved. */
  readonly article = computed(() => {
    const article = this.saved();
    if (!article) throw new Error('Nobody opened an article yet');
    return article;
  });
  readonly isOpen = computed(() => Boolean(this.saved()));
  readonly words = computed<ArticleWords>(() => ({
    ...articleToEdit(this.article()),
    ...this.newWords(),
  }));
  readonly facts = computed<ArticleFacts>(() => ({
    ...factsOf(this.article()),
    ...this.newFacts(),
  }));
  readonly isChanged = computed(
    () =>
      this.isOpen() &&
      (!isSame(this.words(), articleToEdit(this.article())) ||
        !isSame(this.facts(), factsOf(this.article()))),
  );

  readonly issues = computed(() =>
    checkArticle({ ...this.words(), ...this.facts() }),
  );
  /** As long as there is one, nobody can publish it. */
  readonly blocking = computed(() =>
    this.issues().filter(({ weight }) => weight === 'must'),
  );
  readonly length = computed(() => lengthOf(this.words()));

  /** Another one starts over. The same one again keeps what somebody just wrote. */
  open(article: Article): void {
    if (article.id !== this.saved()?.id) this.forget();
    this.saved.set(article);
  }

  write(words: Partial<ArticleWords>): void {
    this.newWords.update((all) => ({ ...all, ...words }));
  }

  describe(facts: Partial<ArticleFacts>): void {
    this.newFacts.update((all) => ({ ...all, ...facts }));
  }

  async save(): Promise<Article> {
    if (!this.isChanged()) return this.article();
    const [words, facts] = [this.newWords(), this.newFacts()];
    const saved = await this.store.write(
      this.article(),
      this.words(),
      this.facts(),
    );
    this.saved.set(saved);
    // Somebody may have gone on writing in the meantime.
    this.newWords.update((all) => without(all, words));
    this.newFacts.update((all) => without(all, facts));
    return saved;
  }

  /** Saves first: nobody publishes less than what they see. */
  async take(step: PublishStep): Promise<void> {
    this.open(await this.store.take(await this.save(), step));
  }

  forget(): void {
    this.newWords.set({});
    this.newFacts.set({});
  }
}

const factsOf = (article: Article): ArticleFacts =>
  Object.fromEntries(
    FACTS.map((name) => [name, article[name]]),
  ) as unknown as ArticleFacts;

/** An answer that nobody gave is the same as an empty one. */
const isSame = (one: object, other: object) => written(one) === written(other);

const written = (value: object) =>
  JSON.stringify(
    Object.entries(value)
      .filter(([, one]) => one !== undefined && one !== '')
      .sort(([a], [b]) => a.localeCompare(b)),
  );

const without = <T extends object>(all: T, saved: T): T =>
  Object.fromEntries(
    Object.entries(all).filter(
      ([name, value]) => saved[name as keyof T] !== value,
    ),
  ) as T;
