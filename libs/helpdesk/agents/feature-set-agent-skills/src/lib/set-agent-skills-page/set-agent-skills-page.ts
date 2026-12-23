import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AgentsStore } from '@marketplace/helpdesk/agents/data-access';
import { STEPS } from '../set-agent-skills-steps';

/** Say what each person can handle, so routing finds them. */
@Component({
  selector: 'helpdesk-set-agent-skills-page',
  imports: [
    Alert,
    FormFlowView,
    LoadFailure,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './set-agent-skills-page.html',
  styles: `
    ds-loading-state {
      display: block;
      max-inline-size: 42rem;
    }
    ds-alert {
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class SetAgentSkillsPage {
  private readonly store = inject(AgentsStore);

  protected readonly kept = this.store.settings('set-agent-skills');

  protected readonly flow = injectFormFlow(
    'helpdesk/agents/set-agent-skills',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set agent skills',
      description: 'Say what each person can handle, so routing finds them.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-agent-skills', this.flow.answers()),
    );
  }
}
