import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  POLICY_STATUSES,
  Policy,
  policyOption,
} from '@marketplace/entities/policy/model';

/** Where it stands, in a word and a color: draft, in review, published, retired. */
@Component({
  selector: 'entity-policy-label',
  imports: [Badge, TextPipe],
  templateUrl: './policy-label.html',
  styleUrl: './policy-label.scss',
})
export class PolicyLabel {
  readonly policy = input.required<Policy>();

  protected readonly status = computed(() =>
    policyOption(POLICY_STATUSES, this.policy().status),
  );
}
