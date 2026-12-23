import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Article } from '@marketplace/entities/article/model';
import {
  MediaAsset,
  fileSizeOf,
} from '@marketplace/entities/media-asset/model';

/** The facts nobody can change, and where the file is shown. */
@Component({
  selector: 'content-file-use',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe],
  template: `
    @let one = file();
    @let size = sizeOf(one);
    <dl>
      @if (one.kind === 'image' && one.picture; as picture) {
        <div>
          <dt>{{ 'Size' | text }}</dt>
          <dd>
            {{
              '{width} by {height} pixels'
                | text: { width: picture.width, height: picture.height }
            }}
          </dd>
        </div>
      }
      <div>
        <dt>{{ 'File' | text }}</dt>
        <dd>
          {{
            size.value
              | number
                : {
                    style: 'unit',
                    unit: size.unit,
                    unitDisplay: size.unit === 'byte' ? 'long' : 'short',
                  }
          }}
        </dd>
      </div>
      <div>
        <dt>{{ 'Uploaded' | text }}</dt>
        <dd>{{ one.uploadedAt | date }}, {{ one.ownerName }}</dd>
      </div>
    </dl>
    <h2>{{ 'Where it is shown' | text }}</h2>
    @if (articles(); as all) {
      @if (all.length) {
        <ul>
          @for (article of all; track article.id) {
            <li>
              <a
                [coreMarketLink]="
                  'content/articles/article-editor/' + article.id
                "
                >{{ article.title }}</a
              >
            </li>
          }
        </ul>
      } @else {
        <p>{{ 'No article shows it.' | text }}</p>
      }
    } @else {
      <p>{{ 'Looking…' | text }}</p>
    }
  `,
  styles: `
    dl {
      display: grid;
      gap: calc(var(--space) * 2);
      margin: 0;
    }

    dl div {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 0 calc(var(--space) * 4);
    }

    dt,
    p {
      color: var(--color-text-muted);
    }

    dd,
    p {
      margin: 0;
    }

    h2 {
      margin-block: calc(var(--space) * 5) calc(var(--space) * 2);
      font-size: 1.125rem;
    }

    ul {
      margin: 0;
      padding-inline-start: calc(var(--space) * 5);
    }
  `,
})
export class FileUse {
  readonly file = input.required<MediaAsset>();
  /** None while somebody still looks for them. */
  readonly articles = input<readonly Article[] | undefined>();
  protected readonly sizeOf = fileSizeOf;
}
