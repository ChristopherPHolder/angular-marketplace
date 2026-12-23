import { Component, inject, output, signal } from '@angular/core';
import { FormField as Field, form, required } from '@angular/forms/signals';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Article } from '@marketplace/entities/article/model';
import { ArticleStore } from '@marketplace/content/articles/data-access';
import { PageSketch } from '@marketplace/content/page-builder/ui';
import { PAGE_STARTS, startPage } from '@marketplace/content/page-builder/util';

/** Asks for a title and for what the page starts with, each with a drawing. */
@Component({
  selector: 'content-new-page',
  imports: [Alert, Button, Field, FormField, Input, PageSketch, TextPipe],
  template: `
    <form (submit)="$event.preventDefault(); start()">
      <ds-form-field [label]="'Title' | text">
        <input dsInput [formField]="form.title" />
      </ds-form-field>
      <fieldset>
        <legend>{{ 'It starts with' | text }}</legend>
        @for (one of starts; track one.name) {
          <label>
            <input
              type="radio"
              name="start"
              [value]="one.name"
              [checked]="one.name === chosen()"
              (change)="chosen.set(one.name)"
            />
            <content-page-sketch [blocks]="one.blocks" />
            <strong>{{ one.label | text }}</strong>
            <small>{{ one.hint | text }}</small>
          </label>
        }
      </fieldset>
      @if (work.problem(); as problem) {
        <ds-alert tone="danger">{{ problem | text }}</ds-alert>
      }
      <button dsButton [disabled]="form().invalid() || work.isBusy()">
        {{ 'Start building' | text }}
      </button>
    </form>
  `,
  styleUrl: './new-page.scss',
})
export class NewPage {
  private readonly store = inject(ArticleStore);
  readonly started = output<Article>();

  protected readonly starts = PAGE_STARTS.map((start) => ({
    ...start,
    blocks: startPage(start.name),
  }));
  protected readonly chosen = signal(PAGE_STARTS[0].name);
  private readonly draft = signal({ title: '' });
  protected readonly form = form(this.draft, ({ title }) => required(title));
  protected readonly work = new Attempt();

  protected async start(): Promise<void> {
    if (this.form().invalid()) return;
    const title = this.draft().title.trim();
    await this.work.run(async () => {
      this.started.emit(
        await this.store.start(title, 'page', startPage(this.chosen())),
      );
    });
  }
}
