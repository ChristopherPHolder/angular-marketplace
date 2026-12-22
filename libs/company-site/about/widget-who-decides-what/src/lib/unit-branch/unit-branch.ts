import {
  Component,
  computed,
  forwardRef,
  input,
  linkedSignal,
} from '@angular/core';
import { UnitNode } from '@marketplace/company-site/about/util';
import { CompanyTextPipe } from '@marketplace/company-site/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';

/**
 * One group with everybody who answers to it. The first ones below the top stand
 * side by side where there is room, the others below each other.
 */
@Component({
  selector: 'company-site-unit-branch',
  imports: [CompanyTextPipe, Icon, TextPipe, forwardRef(() => UnitBranch)],
  templateUrl: './unit-branch.html',
  styleUrl: './unit-branch.scss',
  host: { '[attr.data-depth]': 'depth()', '[class.wide]': 'isWide()' },
})
export class UnitBranch {
  readonly unit = input.required<UnitNode>();
  readonly depth = input(0);

  /** Starts with the top and those right below it. */
  protected readonly isOpen = linkedSignal(() => this.depth() < 2);
  /** The first level with several of them takes the whole width. */
  protected readonly isWide = computed(
    () => this.unit().below.length > 1 && this.depth() < 2,
  );
}
