import { Component, inject, model, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Uploads } from '@marketplace/core/media/data-access';
import { MediaImage, PictureUploads } from '@marketplace/core/media/ui';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Textarea } from '@marketplace/design-system/textarea';
import { HandoverDamage as Damage } from '@marketplace/orders/handover/util';

/** Marks and faults, each in a few words and with photos from that day. */
@Component({
  selector: 'orders-handover-damage',
  imports: [Button, FormField, MediaImage, PictureUploads, TextPipe, Textarea],
  providers: [Uploads],
  template: `<h2>{{ 'Marks and damage' | text }}</h2>
    @if (damage().length) {
      <ul>
        @for (one of damage(); track $index) {
          <li>
            <p>{{ one.words }}</p>
            <button
              dsButton
              variant="ghost"
              size="small"
              type="button"
              (click)="remove(one)"
            >
              {{ 'Remove' | text }}
            </button>
            @if (one.pictures.length) {
              <div class="pictures">
                @for (picture of one.pictures; track picture.src) {
                  <core-media-image ratio="1" [picture]="picture" />
                }
              </div>
            }
          </li>
        }
      </ul>
    }
    <ds-form-field
      [label]="'What do you see, and where?' | text"
      [help]="'Such as: scratch on the left door, as long as a hand' | text"
    >
      <textarea dsTextarea rows="2" [(value)]="words"></textarea>
    </ds-form-field>
    <core-picture-uploads
      [uploads]="uploads.all()"
      [most]="4"
      (added)="uploads.add($event)"
      (removed)="uploads.remove($event)"
      (retried)="uploads.retry($event)"
      >{{ 'Add a photo of it' | text }}</core-picture-uploads
    >
    <button
      dsButton
      variant="secondary"
      type="button"
      [disabled]="!words().trim() || uploads.isBusy()"
      (click)="add()"
    >
      {{ 'Add it to the list' | text }}
    </button>`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 3);
    }
    h2 {
      margin: 0;
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: start;
      gap: calc(var(--space) * 2);
      padding-block: calc(var(--space) * 3);
      border-block-end: 1px solid var(--color-border);
    }
    p {
      margin: 0;
      overflow-wrap: anywhere;
    }
    .pictures {
      grid-column: 1 / -1;
      display: grid;
      grid-template-columns: repeat(auto-fill, 5rem);
      gap: calc(var(--space) * 2);
    }
    button {
      justify-self: start;
    }
  `,
})
export class HandoverDamage {
  protected readonly uploads = inject(Uploads);

  readonly damage = model.required<readonly Damage[]>();

  protected readonly words = signal('');

  protected add(): void {
    const one = {
      words: this.words().trim(),
      pictures: this.uploads.pictures(),
    };
    this.damage.update((all) => [...all, one]);
    this.words.set('');
    for (const upload of this.uploads.all()) this.uploads.remove(upload);
  }

  protected remove(one: Damage): void {
    this.damage.update((all) => all.filter((other) => other !== one));
  }
}
