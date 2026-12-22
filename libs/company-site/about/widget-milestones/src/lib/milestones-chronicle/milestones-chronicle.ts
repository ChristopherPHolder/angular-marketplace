import { Component, input } from '@angular/core';
import { CompanyTextPipe } from '@marketplace/company-site/parts/ui';
import { Milestone } from '../milestones-options';
import { WhenPipe } from '../when-pipe';

/** Everything that happened, to read from top to bottom. The year stays in view. */
@Component({
  selector: 'company-site-milestones-chronicle',
  imports: [CompanyTextPipe, WhenPipe],
  template: `<ol>
    @for (one of milestones(); track one.on + one.title) {
      <li>
        <span class="when">{{ one.on | when }}</span>
        <div>
          <h3>{{ one.title | companyText }}</h3>
          <p>{{ one.text | companyText }}</p>
          @if (one.picture) {
            <img
              [src]="one.picture"
              [alt]="one.shows | companyText"
              width="960"
              height="640"
              loading="lazy"
            />
          }
        </div>
      </li>
    }
  </ol>`,
  styleUrl: './milestones-chronicle.scss',
})
export class MilestonesChronicle {
  readonly milestones = input.required<readonly Milestone[]>();
}
