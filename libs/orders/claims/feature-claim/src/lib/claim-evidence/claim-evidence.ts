import {
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Uploads } from '@marketplace/core/media/data-access';
import { MediaGallery, PictureUploads } from '@marketplace/core/media/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Claim, CLAIM_KIND } from '@marketplace/entities/claim/model';
import { ClaimsStore } from '@marketplace/orders/claims/data-access';

/** The photos of what is wrong. While nobody decided, more can join them. */
@Component({
  selector: 'orders-claim-evidence',
  imports: [Alert, Button, MediaGallery, PictureUploads, TextPipe],
  template: `<h2>{{ 'Photos' | text }}</h2>
    @if (claim().evidence.length) {
      <core-media-gallery
        [label]="'Photos of what is wrong' | text"
        [pictures]="claim().evidence"
        [sizes]="{ phone: '100vw', desktop: '50vw' }"
      />
    } @else {
      <p>{{ 'There are no photos yet.' | text }}</p>
    }
    @if (isOpen()) {
      @if (isAdding()) {
        <core-picture-uploads
          [uploads]="uploads.all()"
          [most]="6"
          (added)="uploads.add($event)"
          (removed)="uploads.remove($event)"
          (retried)="uploads.retry($event)"
        >
          {{ 'Add what helps to understand it' | text }}
        </core-picture-uploads>
        @if (uploads.pictures().length) {
          <button
            dsButton
            type="button"
            [loading]="adding.isBusy() || uploads.isBusy()"
            (click)="add()"
          >
            {{ 'Add them to the claim' | text }}
          </button>
        }
      } @else {
        <button
          dsButton
          variant="secondary"
          type="button"
          (click)="isAdding.set(true)"
        >
          {{ 'Add photos' | text }}
        </button>
      }
    }
    @if (adding.problem(); as problem) {
      <ds-alert tone="danger">{{ problem | text }}</ds-alert>
    }`,
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 4);
    }
    core-media-gallery,
    core-picture-uploads {
      inline-size: 100%;
      max-inline-size: 36rem;
    }
    h2,
    p {
      margin: 0;
    }
    h2 {
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    p {
      color: var(--color-text-muted);
    }
  `,
  providers: [Uploads],
})
export class ClaimEvidence {
  private readonly store = inject(ClaimsStore);
  protected readonly uploads = inject(Uploads);

  readonly claim = input.required<Claim>();
  readonly changed = output<Claim>();

  protected readonly isOpen = computed(() => CLAIM_KIND.isOpen(this.claim()));
  protected readonly isAdding = signal(false);
  protected readonly adding = new Attempt();

  protected async add(): Promise<void> {
    const { id, evidence } = this.claim();
    const isAdded = await this.adding.run(async () =>
      this.changed.emit(
        await this.store.change(id, {
          evidence: [...evidence, ...this.uploads.pictures()],
        }),
      ),
    );
    if (!isAdded) return;
    this.uploads.all().forEach((upload) => this.uploads.remove(upload));
    this.isAdding.set(false);
  }
}
