import { NgTemplateOutlet } from '@angular/common';
import { Component, DOCUMENT, inject, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Link } from '@marketplace/design-system/link';
import { Tab, Tabs } from '@marketplace/design-system/tabs';
import { CopyLine } from './copy-line';

/** Where an agent finds the marketplace, below its address. */
const ADDRESS = '/api/mcp';

/**
 * How somebody lets their agent do it instead: what to say to it, and how each
 * program finds the marketplace. It gets in with their permission, on `/connect`.
 * `docs/agents.md` has the same and more.
 */
@Component({
  selector: 'core-agent-access',
  imports: [CopyLine, Link, NgTemplateOutlet, Tab, Tabs, TextPipe],
  templateUrl: './agent-access.html',
  styleUrl: './agent-access.scss',
})
export class AgentAccess {
  readonly heading = input.required<string>();
  readonly intro = input.required<string>();
  /** What somebody could say to it, in their own words. Already translated. */
  readonly example = input.required<string>();

  private readonly place = inject(DOCUMENT).location;
  protected readonly address = `${this.place?.origin ?? ''}${ADDRESS}`;
  /** Claude and ChatGPT ask from their own servers, and only there. */
  protected readonly isReachable =
    this.place?.protocol === 'https:' &&
    !this.place.port &&
    this.place.hostname !== 'localhost';
  protected readonly claudeCode = `claude mcp add --transport http --scope user marketplace ${this.address}`;
  protected readonly claudeCodeLogin = 'claude mcp login marketplace';
  protected readonly codex = `codex mcp add marketplace --url ${this.address}`;
}
