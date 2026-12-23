import {
  Component,
  DOCUMENT,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { hasOriginal } from '@marketplace/content/media/data-access';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import {
  MediaAsset,
  clippedAddress,
} from '@marketplace/entities/media-asset/model';

/** Everything somebody can do with a file. */
@Component({
  selector: 'content-file-steps',
  imports: [Button, Icon, MarketLink, TextPipe],
  template: `
    @let one = file();
    @if (canManage()) {
      @if (one.kind === 'image') {
        <a dsButton [coreMarketLink]="'content/media/picture-editor/' + one.id">
          <ds-icon name="edit" /> {{ 'Edit the picture' | text }}
        </a>
      } @else if (one.kind === 'video') {
        <a dsButton [coreMarketLink]="'content/media/video-trimmer/' + one.id">
          <ds-icon name="edit" /> {{ 'Cut the film' | text }}
        </a>
      }
    }
    <a
      dsButton
      variant="secondary"
      [href]="one.address"
      [attr.download]="one.name"
    >
      <ds-icon name="download" /> {{ 'Download' | text }}
    </a>
    <button type="button" dsButton variant="secondary" (click)="copy()">
      <ds-icon [name]="isCopied() ? 'check' : 'copy'" />
      {{ (isCopied() ? 'Copied' : 'Copy the address') | text }}
    </button>
    @if (canManage()) {
      @if (canGoBack()) {
        <button
          type="button"
          dsButton
          variant="secondary"
          [disabled]="busy()"
          (click)="restored.emit()"
        >
          <ds-icon name="returns" /> {{ 'Back to the first picture' | text }}
        </button>
      }
      @if (one.status === 'archived') {
        <button
          type="button"
          dsButton
          variant="secondary"
          [disabled]="busy()"
          (click)="moved.emit('ready')"
        >
          {{ 'Use it again' | text }}
        </button>
      } @else if (one.status !== 'processing') {
        <button
          type="button"
          dsButton
          variant="secondary"
          [disabled]="busy()"
          (click)="moved.emit('archived')"
        >
          {{ 'Put away' | text }}
        </button>
      }
      @if (isAsking()) {
        <button
          type="button"
          dsButton
          variant="danger"
          [disabled]="busy()"
          (click)="removed.emit()"
        >
          {{ 'Really remove it' | text }}
        </button>
      } @else {
        <button
          type="button"
          dsButton
          variant="ghost"
          [disabled]="busy() || inUse()"
          (click)="isAsking.set(true)"
        >
          <ds-icon name="trash" /> {{ 'Remove' | text }}
        </button>
      }
      @if (inUse()) {
        <p>
          {{ 'It can only be removed when nothing shows it anymore.' | text }}
        </p>
      }
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
    }

    p {
      flex-basis: 100%;
      margin: 0;
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `,
})
export class FileSteps {
  readonly file = input.required<MediaAsset>();
  readonly canManage = input(false);
  readonly busy = input(false);
  /** Something shows it, so it has to stay. */
  readonly inUse = input(false);
  readonly restored = output<void>();
  readonly moved = output<'ready' | 'archived'>();
  readonly removed = output<void>();

  private readonly window = inject(DOCUMENT).defaultView;
  protected readonly isAsking = signal(false);
  protected readonly isCopied = signal(false);
  protected readonly canGoBack = computed(() => hasOriginal(this.file()));

  /** With where it is, so that it works in an email too. */
  protected async copy(): Promise<void> {
    const { location, navigator } = this.window ?? {};
    const address = new URL(clippedAddress(this.file()), location?.href).href;
    await navigator?.clipboard.writeText(address);
    this.isCopied.set(true);
  }
}
