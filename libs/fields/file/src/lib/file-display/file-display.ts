import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { FileSizePipe } from '@marketplace/fields/shared';
import { FileValue, readFile } from '../file';
import { FileFormatPipe } from '../file-format-pipe';
import { ModelUsePipe } from '../model-use-pipe';

/** File on the page of a listing. */
@Component({
  selector: 'field-file-display',
  imports: [FileFormatPipe, FileSizePipe, Icon, Link, ModelUsePipe],
  template: `
    @if (value(); as file) {
      @if (file.url) {
        <a
          dsLink
          look="standalone"
          [attr.download]="file.name"
          [href]="file.url"
          ><ds-icon name="download" /> {{ file.name }}</a
        >
      } @else {
        {{ file.name }}
      }
      <span class="about"
        >{{ file | fileFormat }} {{ file.size | fileSize }}</span
      >
      @if (file | modelUse; as use) {
        <div class="about use">{{ use }}</div>
      }
    }
  `,
  styles: `
    :host {
      overflow-wrap: anywhere;
    }
    .about {
      margin-inline-start: calc(var(--space) * 2);
      color: var(--color-text-muted);
      font-size: 0.875em;
    }
    .use {
      margin-inline-start: 0;
    }
  `,
})
export class FileDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<FileValue | undefined, unknown>(undefined, {
    transform: readFile,
  });
}
