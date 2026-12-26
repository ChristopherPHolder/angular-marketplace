import { isPlatformServer } from '@angular/common';
import {
  PLATFORM_ID,
  Service,
  TransferState,
  inject,
  makeStateKey,
} from '@angular/core';

type AllTexts = Readonly<Record<string, string>>;

/** A market's own words. Leaving some out isn't worth asking for them again. */
const FEW = 500;
const ARE_SOME = makeStateKey<boolean>('sent-some-texts');

/**
 * A language is over a megabyte of texts, and a page shows a few hundred of
 * them. So the server sends those along with it, and the browser loads the rest
 * once the page works.
 */
@Service()
export class SentTexts {
  private readonly transferState = inject(TransferState);
  private readonly used = isPlatformServer(inject(PLATFORM_ID))
    ? new Set<string>()
    : undefined;

  /** In the browser: the server left some out. */
  readonly areSome = this.transferState.get(ARE_SOME, false);

  /** Somebody wrote this. Only counts while the server draws a page. */
  use(english: string): void {
    this.used?.add(english);
  }

  /** What the page needs of them, once it is drawn. */
  onlyUsed(texts: AllTexts): AllTexts {
    const all = Object.entries(texts);
    if (!this.used || all.length <= FEW) return texts;
    this.transferState.set(ARE_SOME, true);
    return Object.fromEntries(
      all.filter(([english]) => this.used?.has(english)),
    );
  }
}
