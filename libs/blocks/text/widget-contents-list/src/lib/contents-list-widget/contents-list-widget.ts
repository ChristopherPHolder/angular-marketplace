import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlockHeading, anchorOf } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  ContentsListOptions,
  readContentsListOptions,
} from '../contents-list-options';

/** What is on a long page. Each line leads to the block with that heading. */
@Component({
  selector: 'blocks-contents-list-widget',
  imports: [BlockHeading, RouterLink, TextPipe],
  template: `<nav [attr.aria-label]="options.title || 'On this page' | text">
    <blocks-block-heading [heading]="options.title" />
    <ol>
      @for (one of options.headings; track $index) {
        <li>
          <a
            [routerLink]="[]"
            [fragment]="partOf(one)"
            queryParamsHandling="preserve"
            >{{ one | text }}</a
          >
        </li>
      }
    </ol>
  </nav>`,
  styleUrl: './contents-list-widget.scss',
})
export class ContentsListWidget {
  private readonly widget = injectWidget<ContentsListOptions>();
  protected readonly options = readContentsListOptions(this.widget.options);
  protected partOf(heading: string): string {
    return anchorOf(heading);
  }
}
