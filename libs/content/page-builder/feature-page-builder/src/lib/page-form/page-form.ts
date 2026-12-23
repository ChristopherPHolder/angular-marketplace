import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaChoice } from '@marketplace/core/media/data-access';
import { MediaImage } from '@marketplace/core/media/ui';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { Switch } from '@marketplace/design-system/switch';
import { Textarea } from '@marketplace/design-system/textarea';
import { ArticleWriting } from '@marketplace/content/articles/data-access';
import { slugFor } from '@marketplace/content/articles/util';

/** What the page is called, what it starts with, and where it is. */
@Component({
  selector: 'content-page-form',
  imports: [
    Button,
    FormField,
    Icon,
    Input,
    MediaImage,
    Switch,
    TextPipe,
    Textarea,
  ],
  template: `
    @let words = writing.words();
    @let facts = writing.facts();
    <ds-form-field [label]="'Title' | text">
      <input
        dsInput
        maxlength="200"
        [value]="words.title"
        (valueChange)="writing.write({ title: $event })"
      />
    </ds-form-field>
    <ds-form-field
      [label]="'Summary' | text"
      [help]="'Below the title, and wherever somebody shares the page.' | text"
    >
      <textarea
        dsTextarea
        rows="3"
        maxlength="400"
        [value]="words.summary"
        (valueChange)="writing.write({ summary: $event })"
      ></textarea>
    </ds-form-field>
    <div class="picture">
      @if (words.picture; as picture) {
        <core-media-image [picture]="picture" ratio="21 / 9" />
      }
      <div>
        @if (media.isThere()) {
          <button
            type="button"
            dsButton
            size="small"
            variant="secondary"
            (click)="choosePicture()"
          >
            <ds-icon name="image" />
            {{
              (words.picture ? 'Another picture' : 'Add a picture for the top')
                | text
            }}
          </button>
        }
        @if (words.picture) {
          <button
            type="button"
            dsButton
            size="small"
            variant="secondary"
            (click)="writing.write({ picture: undefined })"
          >
            {{ 'Without a picture' | text }}
          </button>
        }
      </div>
    </div>
    <ds-form-field [label]="'Address' | text" [help]="address() + facts.slug">
      <input
        dsInput
        maxlength="120"
        autocapitalize="none"
        spellcheck="false"
        [value]="facts.slug"
        (valueChange)="writing.describe({ slug: $event.trim() })"
      />
    </ds-form-field>
    <button
      type="button"
      dsButton
      size="small"
      variant="secondary"
      (click)="takeFromTitle()"
    >
      {{ 'Take it from the title' | text }}
    </button>
    <ds-switch
      [checked]="facts.unlisted"
      (checkedChange)="writing.describe({ unlisted: $event })"
    >
      {{ 'Only for people who have the link' | text }}
    </ds-switch>
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: calc(var(--space) * 4);
      justify-items: start;
    }

    ds-form-field,
    .picture {
      inline-size: 100%;
    }

    .picture {
      display: grid;
      gap: calc(var(--space) * 2);

      div {
        display: flex;
        flex-wrap: wrap;
        gap: calc(var(--space) * 2);
      }
    }

    core-media-image {
      display: block;
      overflow: hidden;
      border-radius: var(--radius);
    }
  `,
})
export class PageForm {
  protected readonly writing = inject(ArticleWriting);
  protected readonly media = inject(MediaChoice);
  private readonly configuration = inject(MarketStore).configuration;

  /** What comes before its own part of the address. */
  protected readonly address = computed(
    () => `/${this.configuration().market}/content/pages/page/`,
  );

  protected takeFromTitle(): void {
    const { language } = this.writing.article();
    this.writing.describe({
      slug: slugFor(this.writing.words().title, language),
    });
  }

  protected async choosePicture(): Promise<void> {
    const [picture] = await this.media.ask();
    if (picture) this.writing.write({ picture });
  }
}
