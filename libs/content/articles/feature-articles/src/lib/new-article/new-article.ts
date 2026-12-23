import { Component, inject, output, signal } from '@angular/core';
import { FormField as Field, form, required } from '@angular/forms/signals';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { Article, ArticleKind } from '@marketplace/entities/article/model';
import { ArticleStore } from '@marketplace/content/articles/data-access';

/** Each starts with other blocks, so that nobody faces an empty page. */
const KINDS: readonly {
  readonly value: ArticleKind;
  readonly label: string;
  readonly hint: string;
}[] = [
  {
    value: 'guide',
    label: 'Guide',
    hint: 'Helps people choose or do something',
  },
  { value: 'news', label: 'News', hint: 'Something happened' },
  { value: 'help', label: 'Help', hint: 'Answers one question, step by step' },
  { value: 'page', label: 'Page', hint: 'About you, or how you work' },
  { value: 'story', label: 'Customer story', hint: 'What it did for somebody' },
  { value: 'feature', label: 'Feature', hint: 'What people can do with it' },
  {
    value: 'press-release',
    label: 'Press release',
    hint: 'For people who write about you',
  },
];

/** Asks for what an article can't start without. */
@Component({
  selector: 'content-new-article',
  imports: [
    Alert,
    Button,
    Field,
    FormField,
    Input,
    Radio,
    RadioOption,
    TextPipe,
  ],
  template: `
    <form (submit)="$event.preventDefault(); start()">
      <ds-form-field [label]="'Title' | text">
        <input dsInput [formField]="form.title" />
      </ds-form-field>
      <ds-radio
        appearance="card"
        [label]="'What is it?' | text"
        [formField]="form.kind"
      >
        @for (kind of kinds; track kind.value) {
          <ds-radio-option
            [value]="kind.value"
            [description]="kind.hint | text"
          >
            {{ kind.label | text }}
          </ds-radio-option>
        }
      </ds-radio>
      @if (work.problem(); as problem) {
        <ds-alert tone="danger">{{ problem | text }}</ds-alert>
      }
      <button dsButton [disabled]="form().invalid() || work.isBusy()">
        {{ 'Start writing' | text }}
      </button>
    </form>
  `,
  styles: `
    form {
      display: grid;
      gap: calc(var(--space) * 5);
    }

    button {
      justify-self: start;
    }
  `,
})
export class NewArticle {
  private readonly store = inject(ArticleStore);
  readonly started = output<Article>();

  protected readonly kinds = KINDS;
  private readonly draft = signal({ title: '', kind: 'guide' });
  protected readonly form = form(this.draft, ({ title }) => required(title));
  protected readonly work = new Attempt();

  protected async start(): Promise<void> {
    if (this.form().invalid()) return;
    const { title, kind } = this.draft();
    await this.work.run(async () => {
      this.started.emit(
        await this.store.start(title.trim(), kind as ArticleKind),
      );
    });
  }
}
