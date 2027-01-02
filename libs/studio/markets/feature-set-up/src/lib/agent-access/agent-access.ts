import { DOCUMENT } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { CopyButton } from '@marketplace/design-system/copy-button';
import {
  AgentKey,
  MarketsStore,
} from '@marketplace/studio/markets/data-access';

/** Where an agent finds the marketplace, below its address. */
const ADDRESS = '/api/mcp';

/** Somebody who tries the demo shares their account with everybody else there. */
const whyNot = (error: unknown) =>
  (error as { status?: number } | undefined)?.status === 403
    ? 'Agents can’t work for an account that people share.'
    : 'That didn’t work. Try it again in a moment.';

/**
 * Lets an agent set up the market instead: a key in the name of whoever is
 * signed in, and what the agent needs to be told. The key is shown this once.
 */
@Component({
  selector: 'studio-agent-access',
  imports: [Alert, Button, CopyButton, DatePipe, MarketLink, TextPipe],
  templateUrl: './agent-access.html',
  styleUrl: './agent-access.scss',
})
export class AgentAccess {
  private readonly markets = inject(MarketsStore);
  private readonly origin = inject(DOCUMENT).location?.origin ?? '';

  protected readonly making = new Attempt(whyNot);
  protected readonly made = signal<AgentKey | undefined>(undefined);
  protected readonly address = `${this.origin}${ADDRESS}`;
  /** How most agents are told about a server like this. */
  protected readonly settings = computed(() => {
    const key = this.made()?.key;
    if (!key) return '';
    const marketplace = {
      type: 'http',
      url: this.address,
      headers: { Authorization: `Bearer ${key}` },
    };
    return JSON.stringify({ mcpServers: { marketplace } }, null, 2);
  });

  protected async make(): Promise<void> {
    await this.making.run(async () =>
      this.made.set(await this.markets.makeAgentKey()),
    );
  }
}
