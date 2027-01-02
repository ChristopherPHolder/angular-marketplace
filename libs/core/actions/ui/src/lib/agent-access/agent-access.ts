import { Component, DOCUMENT, inject, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { CopyButton } from '@marketplace/design-system/copy-button';

/** Where an agent finds the marketplace, below its address. */
const ADDRESS = '/api/mcp';

/**
 * How somebody lets their agent do it instead: where it finds the marketplace,
 * and what to say to it. It gets in with their permission, on `/connect`.
 */
@Component({
  selector: 'core-agent-access',
  imports: [CopyButton, TextPipe],
  templateUrl: './agent-access.html',
  styleUrl: './agent-access.scss',
})
export class AgentAccess {
  readonly heading = input.required<string>();
  readonly intro = input.required<string>();
  /** What somebody could say to it, in their own words. Already translated. */
  readonly example = input.required<string>();

  private readonly origin = inject(DOCUMENT).location?.origin ?? '';
  protected readonly address = `${this.origin}${ADDRESS}`;
  protected readonly command = `claude mcp add --transport http marketplace ${this.address}`;
}
