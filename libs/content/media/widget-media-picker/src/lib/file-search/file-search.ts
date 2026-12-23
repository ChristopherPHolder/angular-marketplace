import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { MediaStore } from '@marketplace/content/media/data-access';
import { MediaTile } from '@marketplace/content/media/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { ListEmpty, ListPages, ListToolbar } from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MediaAsset } from '@marketplace/entities/media-asset/model';

/** Finds files and shows them. What a file does, its owner says. */
@Component({
  selector: 'content-file-search',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    LoadingState,
    MediaTile,
    TextPipe,
  ],
  template: `
    <core-list-toolbar
      searchLabel="Search in files"
      [text]="text()"
      [total]="total()"
      (textChange)="look($event)"
    />
    @if (files.hasValue()) {
      @let found = files.value();
      @if (found.items.length) {
        <ul [attr.aria-label]="'Files' | text">
          @for (file of found.items; track file.id) {
            <li>
              <content-media-tile
                [file]="file"
                [link]="
                  opens() ? 'content/media/media-details/' + file.id : undefined
                "
                [chosen]="chosenIds().has(file.id)"
                (toggled)="picked.emit(file)"
              />
            </li>
          }
        </ul>
        <core-list-pages
          [count]="pages()"
          [page]="page()"
          (pageChange)="page.set($event)"
        />
      } @else {
        <core-list-empty
          icon="image"
          heading="No files here"
          hint="Add pictures, and use them in everything you write."
          [isNarrowed]="!!text()"
          (cleared)="look('')"
        />
      }
    } @else if (files.error()) {
      <core-error-message
        message="We couldn’t load the files"
        (retry)="files.reload()"
      />
    } @else {
      <ds-loading-state like="card" [count]="4" [label]="'Loading' | text" />
    }
  `,
  styles: `
    :host {
      display: grid;
      align-content: start;
      gap: calc(var(--space) * 4);
    }

    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(9rem, 45%), 1fr));
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }

    li {
      display: grid;
      min-inline-size: 0;
    }
  `,
})
export class FileSearch {
  readonly count = input(12);
  readonly folder = input<string>();
  /** Only pictures, for whoever needs something to show in a text. */
  readonly onlyPictures = input(false, { transform: booleanAttribute });
  /** Whether a file leads to its page. Otherwise pressing it picks it. */
  readonly opens = input(false, { transform: booleanAttribute });
  readonly startWith = input<string>();
  readonly chosen = input<readonly MediaAsset[]>([]);
  readonly picked = output<MediaAsset>();

  private readonly written = signal<string | undefined>(undefined);
  protected readonly text = computed(
    () => this.written() ?? this.startWith() ?? '',
  );
  protected readonly page = signal(1);
  protected readonly files = inject(MediaStore).files(() => {
    const folder = this.folder();
    return {
      page: this.page(),
      pageSize: this.count(),
      sort: '-uploadedAt',
      ...(this.text() && { text: this.text() }),
      filters: {
        ...(folder && { folder }),
        // What is still being prepared can't be shown to anybody yet.
        ...(this.onlyPictures() && { kind: 'image', status: 'ready' }),
      },
    };
  });
  protected readonly total = computed(() =>
    this.files.hasValue() ? this.files.value().total : undefined,
  );
  protected readonly pages = computed(() =>
    Math.ceil((this.total() ?? 0) / this.count()),
  );
  protected readonly chosenIds = computed(
    () => new Set(this.chosen().map(({ id }) => id)),
  );

  protected look(text: string): void {
    this.written.set(text);
    this.page.set(1);
  }
}
