import { Component, computed, input } from '@angular/core';
import { CompanyTextPipe } from '@marketplace/company-site/parts/ui';
import { AmountPipe } from '@marketplace/core/localization/ui';

export interface BarPart {
  readonly label: string;
  readonly amount: number;
  readonly note?: string;
  /** The one the eye should find. */
  readonly stands?: boolean;
}

/**
 * An amount in one piece, cut into its parts, with the words for each below. The
 * bar only repeats what the list says.
 */
@Component({
  selector: 'company-site-share-bar',
  imports: [AmountPipe, CompanyTextPipe],
  templateUrl: './share-bar.html',
  styleUrl: './share-bar.scss',
})
export class ShareBar {
  readonly parts = input.required<readonly BarPart[]>();

  protected readonly tones = computed(() => {
    const plain = this.parts().filter(({ stands }) => !stands);
    return this.parts().map((part) =>
      part.stands ? 100 : 62 - (plain.indexOf(part) / plain.length) * 46,
    );
  });
}
