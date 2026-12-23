import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { ProjectRow } from '@marketplace/entities/project/ui';
import { TemplatesStore } from '@marketplace/projects/templates/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'planned', label: 'Planned' },
  { status: 'running', label: 'Under way' },
  { status: 'paused', label: 'On hold' },
  { status: 'done', label: 'Done' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'projects/templates',
    label: 'Project templates',
    hint: 'Projects ready to be copied.',
  },
  {
    path: 'projects/templates/make-a-project-template',
    label: 'Make a project template',
    hint: 'Turn a project that went well into a pattern.',
  },
  {
    path: 'projects/templates/start-from-a-template',
    label: 'Start from a template',
    hint: 'Get a whole plan in one step.',
  },
];

/** Whether projects from templates finish better. */
@Component({
  selector: 'projects-template-results-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    ProjectRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './template-results-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    section,
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
    section h2 {
      margin-block-end: var(--space);
      font-size: 1.125rem;
    }
    section p {
      max-inline-size: 65ch;
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class TemplateResultsPage {
  private readonly store = inject(TemplatesStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    planned: this.store.count({ status: 'planned' }),
    running: this.store.count({ status: 'running' }),
    paused: this.store.count({ status: 'paused' }),
    done: this.store.count({ status: 'done' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Template results',
      description: 'Whether projects from templates finish better.',
      isPrivate: true,
    }));
  }
}
