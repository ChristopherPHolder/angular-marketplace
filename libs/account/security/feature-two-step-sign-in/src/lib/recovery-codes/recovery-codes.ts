import {
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { FileSaver } from '@marketplace/core/documents/data-access';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { CopyButton } from '@marketplace/design-system/copy-button';
import { Icon } from '@marketplace/design-system/icon';

/**
 * Ways in for somebody who lost their phone. We only know what they look like
 * scrambled, so this is the one time they are shown, and nobody leaves without
 * saying that they kept them.
 */
@Component({
  selector: 'account-recovery-codes',
  imports: [Alert, Button, Checkbox, CopyButton, Icon, TextPipe],
  templateUrl: './recovery-codes.html',
  styleUrl: './recovery-codes.scss',
})
export class RecoveryCodes {
  private readonly files = inject(FileSaver);
  private readonly market = inject(MarketStore);

  readonly codes = input.required<readonly string[]>();
  readonly kept = output<void>();

  protected readonly areKept = signal(false);
  protected readonly all = computed(() => this.codes().join('\n'));

  protected save(): void {
    const { market } = this.market.configuration();
    this.files.save(`${market}-recovery-codes.txt`, `${this.all()}\n`);
  }
}
