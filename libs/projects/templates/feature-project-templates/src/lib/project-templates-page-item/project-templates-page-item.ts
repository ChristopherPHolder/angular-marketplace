import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Project } from '@marketplace/entities/project/model';
import { ProjectTitlePipe } from '@marketplace/entities/project/ui';

/** Tells one of the projects from the others. */
@Component({
  selector: 'projects-project-templates-page-item',
  imports: [Icon, MarketLink, ProjectTitlePipe],
  template: `<span class="mark"><ds-icon name="workflow" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="'projects/templates/project-template/' + project().id"
        >{{ project() | projectTitle }}</a
      >
      <small>
        <span>{{ project().ownerName }}</span>
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
  `,
})
export class ProjectTemplatesPageItem {
  readonly project = input.required<Project>();
}
