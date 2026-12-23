import { Component, input } from '@angular/core';
import { CompanyTextPipe } from '@marketplace/company-site/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import type { Plan, PlanFeature } from '../plans-options';

/** What is in every plan, next to each other. */
@Component({
  selector: 'company-site-plan-features',
  imports: [CompanyTextPipe, Icon, TextPipe],
  template: `<table>
    <caption>
      {{
        'What is in them' | text
      }}
    </caption>
    <thead>
      <tr>
        <td></td>
        @for (plan of plans(); track plan.name) {
          <th scope="col">{{ plan.name | companyText }}</th>
        }
      </tr>
    </thead>
    <tbody>
      @for (feature of features(); track feature.name) {
        <tr>
          <th scope="row">{{ feature.name | companyText }}</th>
          @for (plan of plans(); track plan.name) {
            <td>
              @switch (feature.values[$index]) {
                @case ('yes') {
                  <ds-icon name="check" [label]="'Yes' | text" />
                }
                @case ('no') {
                  <ds-icon name="minus" [label]="'No' | text" />
                }
                @default {
                  {{ feature.values[$index] | companyText }}
                }
              }
            </td>
          }
        </tr>
      }
    </tbody>
  </table>`,
  styleUrl: './plan-features.scss',
  host: { '[style.--plans]': 'plans().length' },
})
export class PlanFeatures {
  readonly plans = input.required<readonly Plan[]>();
  readonly features = input.required<readonly PlanFeature[]>();
}
