import { DOCUMENT, DestroyRef, Service, inject } from '@angular/core';

/** Something an agent in the browser of a visitor can do on the open page. */
export interface AgentTool {
  /** Such as `try_changes`. */
  readonly name: string;
  /** For the agent: what it does, and when to use it. */
  readonly description: string;
  /** JSON Schema of an object: what it needs to know. */
  readonly input: object;
  /** It changes nothing, not even on the page. */
  readonly onlyReads?: boolean;
  /** Whatever it throws, the agent reads the message as `refused`. */
  readonly run: (input: Readonly<Record<string, unknown>>) => unknown;
}

type Execute = (input: Readonly<Record<string, unknown>>) => Promise<unknown>;
type Register = (tool: object, options: { signal: AbortSignal }) => unknown;

/** Where browsers have it. Both are drafts, and they don't agree on the names. */
interface WithAgents {
  readonly parent: unknown;
  /** https://webmachinelearning.github.io/webmcp/ */
  readonly toolManager?: { readonly registerTool: Register };
  readonly document: {
    /** https://developer.chrome.com/docs/ai/webmcp/imperative-api */
    readonly modelContext?: { readonly registerTool: Register };
  };
}

const ANY_OBJECT = { type: 'object' };

function register(
  { toolManager, document: { modelContext } }: WithAgents,
  { name, description, input, onlyReads = false, run }: AgentTool,
  signal: AbortSignal,
): unknown {
  const execute: Execute = async (given) => {
    try {
      return await run(given);
    } catch (error) {
      // Chrome only says "failed" for what is thrown, and keeps the reason.
      return { refused: error instanceof Error ? error.message : `${error}` };
    }
  };
  if (toolManager) {
    const naturalLanguageProperties = {
      description,
      inputSchema: input,
      outputSchema: ANY_OBJECT,
      annotations: { effectHint: onlyReads ? 'none' : 'modifies' },
    };
    return toolManager.registerTool(
      { name, naturalLanguageProperties, execute },
      { signal },
    );
  }
  return modelContext?.registerTool(
    {
      name,
      description,
      inputSchema: input,
      annotations: { readOnlyHint: onlyReads },
      execute,
    },
    { signal },
  );
}

/** What the open page offers to agents. In most browsers nobody asks for it. */
@Service()
export class AgentTools {
  private readonly window = inject(DOCUMENT)
    .defaultView as unknown as WithAgents | null;
  private readonly offered = new Map<
    string,
    { users: number; readonly ends: AbortController }
  >();

  /**
   * Whether anybody in this browser would use a tool. A page inside of another
   * one, such as a preview, leaves that to the page around it.
   */
  get canOffer(): boolean {
    const { window } = this;
    return Boolean(
      window &&
        (window.toolManager ?? window.document.modelContext) &&
        window.parent === window,
    );
  }

  /** Two parts of a page can offer the same one. It goes with the last of them. */
  offer(tool: AgentTool): () => void {
    const { window, offered } = this;
    if (!window) return () => undefined;
    const known = offered.get(tool.name) ?? {
      users: 0,
      ends: new AbortController(),
    };
    const { ends } = known;
    if (!known.users++) {
      offered.set(tool.name, known);
      // A browser that refuses one is a page without it, and no failure.
      Promise.resolve()
        .then(() => register(window, tool, ends.signal))
        .catch(() => undefined);
    }
    let isOver = false;
    return () => {
      if (isOver) return;
      isOver = true;
      if (--known.users) return;
      offered.delete(tool.name);
      ends.abort();
    };
  }
}

/**
 * Lets an agent in the browser use these while a part of the page is there
 * (WebMCP). It acts as the visitor, so nothing here may do what they couldn't
 * do themselves. Call it where `inject()` works.
 */
export function offerToAgents(...tools: readonly AgentTool[]): void {
  const all = inject(AgentTools);
  const ends = tools.map((tool) => all.offer(tool));
  inject(DestroyRef).onDestroy(() => ends.forEach((end) => end()));
}
