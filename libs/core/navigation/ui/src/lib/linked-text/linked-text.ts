import { Component, computed, input } from '@angular/core';
import { Params } from '@angular/router';
import { MarketLink } from '../market-link/market-link';

const LINKED = /^(.*?)\[(.+?)\](.*)$/s;

/**
 * A sentence with a link in it, already translated:
 * `<core-linked-text [text]="'I agree to the [terms]' | text" link="content/terms" />`.
 * What stands in brackets is the link, so each language has it where it belongs.
 */
@Component({
  selector: 'core-linked-text',
  imports: [MarketLink],
  template: `{{ parts().before
    }}<a
      [coreMarketLink]="link()"
      [marketLinkParams]="params()"
      [target]="newTab() ? '_blank' : undefined"
      >{{ parts().words }}</a
    >{{ parts().after }}`,
  styles: `
    a {
      color: inherit;
    }
  `,
})
export class LinkedText {
  readonly text = input.required<string>();
  readonly link = input.required<string>();
  readonly params = input<Params>({});
  /** For what people read in the middle of a form, so they keep their answers. */
  readonly newTab = input(false);

  /** Without brackets all of it is the link. */
  protected readonly parts = computed(() => {
    const [, before = '', words = this.text(), after = ''] =
      LINKED.exec(this.text()) ?? [];
    return { before, words, after };
  });
}
