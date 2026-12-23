import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { UserRow } from '@marketplace/entities/user/ui';
import { AgentsStore } from '@marketplace/helpdesk/agents/data-access';
import { SkillGapsOptions, readSkillGapsOptions } from '../skill-gaps-options';

/** People who were asked to help and have not yet. */
@Component({
  selector: 'helpdesk-skill-gaps-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    UserRow,
  ],
  templateUrl: './skill-gaps-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((users.hasValue() && !users.value().items.length))`,
  },
})
export class SkillGapsWidget {
  private readonly widget = injectWidget<SkillGapsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AgentsStore);
  protected readonly options = readSkillGapsOptions(this.widget.options);
  protected readonly users = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'invited' },
    pageSize: this.options.count,
  }));
}
