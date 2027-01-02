import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { DOCUMENT, Service, computed, effect, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Texts } from '@marketplace/core/localization/util';
import { LiveChanges } from '@marketplace/core/realtime/util';
import { Session } from '@marketplace/core/session/util';
import { safeReturnUrl } from '@marketplace/toolkit/urls';
import { firstValueFrom } from 'rxjs';
import { AgentTools } from './agent-tools';

const ADDRESS = '/api/mcp';
/** The revision of the protocol without a conversation: each request stands alone. */
const VERSION = '2026-07-28';
/** More than that, nobody reads before they say yes. */
const MOST_LETTERS = 1500;

/** How the protocol describes a tool. */
interface ServerTool {
  readonly name: string;
  readonly description?: string;
  readonly inputSchema: object;
  readonly annotations?: {
    readonly readOnlyHint?: boolean;
    readonly destructiveHint?: boolean;
  };
}

interface Result {
  readonly isError?: boolean;
  readonly structuredContent?: Readonly<Record<string, unknown>>;
  readonly content?: readonly { readonly text?: string }[];
}

type Given = Readonly<Record<string, unknown>>;

/**
 * The tools of our own server, for an agent in the browser. They are the ones
 * that programs get, so both can do the same. Here the page asks with the
 * session of whoever is signed in, and asks that person before anything is for
 * real: nobody else would.
 */
@Service()
export class ServerTools {
  private readonly http = inject(HttpClient);
  private readonly tools = inject(AgentTools);
  private readonly changes = inject(LiveChanges);
  private readonly router = inject(Router);
  private readonly texts = inject(Texts);
  private readonly window = inject(DOCUMENT).defaultView;
  private readonly session = inject(Session);
  private readonly person = computed(() => this.session.user()?.id);
  private asked = 0;

  constructor() {
    this.offerPages();
    effect((onCleanup) => {
      if (!this.person()) return;
      const ends: (() => void)[] = [];
      let isOver = false;
      onCleanup(() => {
        isOver = true;
        ends.forEach((end) => end());
      });
      this.list().then(
        (tools) => {
          if (!isOver) ends.push(...tools.map((tool) => this.offer(tool)));
        },
        // They come with the next person, or the next page that is loaded.
        () => undefined,
      );
    });
  }

  private offerPages(): void {
    this.tools.offer({
      name: 'open_page',
      description:
        'Opens a page of this marketplace in the window of the person, such as the `page` of an answer.',
      input: {
        type: 'object',
        properties: {
          page: { type: 'string', description: 'Such as `/boats/search`' },
        },
        required: ['page'],
      },
      run: async ({ page }) => {
        const here = this.window?.location.origin ?? '';
        const path = `${page}`.replace(here, '') || '/';
        return {
          isShown: await this.router.navigateByUrl(safeReturnUrl(path, '/')),
        };
      },
    });
  }

  private async list(): Promise<readonly ServerTool[]> {
    const { tools } = await this.ask<{ tools: readonly ServerTool[] }>(
      'tools/list',
    );
    return tools;
  }

  private offer(tool: ServerTool): () => void {
    const { name, description = '', inputSchema, annotations = {} } = tool;
    const { readOnlyHint: onlyReads = false, destructiveHint } = annotations;
    return this.tools.offer({
      name,
      description,
      input: inputSchema,
      onlyReads,
      run: async (given) => {
        const isForReal = !onlyReads && destructiveHint !== false;
        if (isForReal && !(await this.isWanted(tool, given))) {
          throw new Error('The person said no');
        }
        const answer = await this.call(name, given);
        const { market } = given;
        if (!onlyReads && typeof market === 'string') {
          this.changes.tell({ kind: 'market', id: market });
        }
        return answer;
      },
    });
  }

  private async call(name: string, given: Given): Promise<Given> {
    const result = await this.ask<Result>(
      'tools/call',
      { name, arguments: given },
      name,
    );
    const said = result.content?.[0]?.text ?? '';
    if (result.isError) throw new Error(said || 'That didn’t work');
    return result.structuredContent ?? { said };
  }

  /** In a window of the browser itself, which an agent on the page can't press. */
  private async isWanted(
    { name, description = '' }: ServerTool,
    given: Given,
  ): Promise<boolean> {
    const { action, ...values } = given;
    const does = action
      ? (await this.call('describe_action', { action }))['does']
      : description.split('. ')[0];
    const all = JSON.stringify(values, null, 2);
    const question = [
      this.texts.text('An agent wants to do this in your name. Is that right?'),
      `${does ?? action ?? name}`,
      all.length > MOST_LETTERS ? `${all.slice(0, MOST_LETTERS)}…` : all,
    ];
    return this.window?.confirm(question.join('\n\n')) ?? false;
  }

  private async ask<Answer>(
    method: string,
    params: object = {},
    name?: string,
  ): Promise<Answer> {
    const _meta = {
      'io.modelcontextprotocol/protocolVersion': VERSION,
      'io.modelcontextprotocol/clientCapabilities': {},
    };
    const body = {
      jsonrpc: '2.0',
      id: ++this.asked,
      method,
      params: { ...params, _meta },
    };
    const headers = {
      accept: 'application/json, text/event-stream',
      'mcp-protocol-version': VERSION,
      'mcp-method': method,
      ...(name && { 'mcp-name': name }),
    };
    const answer = await firstValueFrom(
      this.http.post<{ result?: Answer; error?: { message: string } }>(
        ADDRESS,
        body,
        { headers },
      ),
    ).catch((error: HttpErrorResponse) => {
      const said = error.error as { message?: string } | null;
      throw new Error(said?.message ?? error.message);
    });
    if (!answer.result) {
      throw new Error(answer.error?.message ?? 'That didn’t work');
    }
    return answer.result;
  }
}
