import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Badge } from '@marketplace/design-system/badge';
import { Link } from '@marketplace/design-system/link';
import { FileSizePipe } from '../file-size-pipe';
import { ModelFile, readModelFile } from '../model-file';
import { ModelFormatPipe } from '../model-format-pipe';

/** Model file on the page of a listing. */
@Component({
  selector: 'field-model-file-display',
  imports: [Badge, FileSizePipe, Link, ModelFormatPipe],
  template: `
    @if (value(); as file) {
      <div class="file">
        <ds-badge>{{ file | modelFormat }}</ds-badge>
        @if (file.url) {
          <a
            dsLink
            look="standalone"
            [attr.download]="file.name"
            [href]="file.url"
            >{{ file.name }}</a
          >
        } @else {
          {{ file.name }}
        }
        <span class="about">{{ file.size | fileSize }}</span>
      </div>
      <div class="about">{{ file | modelFormat: 'use' }}</div>
    }
  `,
  styles: `
    .file {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
      overflow-wrap: anywhere;
    }
    .about {
      color: var(--color-text-muted);
      font-size: 0.875em;
    }
  `,
})
export class ModelFileDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<ModelFile | undefined, unknown>(undefined, {
    transform: readModelFile,
  });
}
