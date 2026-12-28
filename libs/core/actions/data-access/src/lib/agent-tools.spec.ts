import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AgentTool, AgentTools } from './agent-tools';

interface Offered {
  readonly tool: Record<string, unknown> & {
    execute(input: object): Promise<unknown>;
  };
  readonly signal: AbortSignal;
}

const GREET: AgentTool = {
  name: 'greet',
  description: 'Says hello.',
  input: { type: 'object', properties: { name: { type: 'string' } } },
  onlyReads: true,
  run: ({ name }) => ({ said: `Hello ${name}` }),
};

describe(AgentTools, () => {
  it('offers a tool the way the standard wants it', async () => {
    const { tools, offered } = create('standard');

    tools.offer(GREET);

    await expect.poll(() => offered).toHaveLength(1);
    expect(offered[0].tool).toMatchObject({
      name: 'greet',
      naturalLanguageProperties: {
        description: 'Says hello.',
        inputSchema: GREET.input,
        annotations: { effectHint: 'none' },
      },
    });
    const answer = await offered[0].tool.execute({ name: 'Ada' });
    expect(answer).toEqual({ said: 'Hello Ada' });
  });

  it('offers it the way Chrome wants it', async () => {
    const { tools, offered } = create('chrome');

    tools.offer(GREET);

    await expect.poll(() => offered).toHaveLength(1);
    expect(offered[0].tool).toMatchObject({
      name: 'greet',
      description: 'Says hello.',
      inputSchema: GREET.input,
      annotations: { readOnlyHint: true },
    });
  });

  it('tells the agent why something was refused', async () => {
    const { tools, offered } = create('chrome');
    const run = () => Promise.reject(new Error('The shop is closed'));

    tools.offer({ ...GREET, run });

    await expect.poll(() => offered).toHaveLength(1);
    const answer = await offered[0].tool.execute({});
    expect(answer).toEqual({ refused: 'The shop is closed' });
  });

  it('takes it away with the last part of the page that offers it', async () => {
    const { tools, offered } = create('standard');
    const ends = [tools.offer(GREET), tools.offer(GREET)];
    await expect.poll(() => offered).toHaveLength(1);

    ends[0]();
    expect(offered[0].signal.aborted).toBe(false);
    ends[1]();

    expect(offered[0].signal.aborted).toBe(true);
  });

  function create(browser: 'standard' | 'chrome') {
    const offered: Offered[] = [];
    const registerTool = (
      tool: Offered['tool'],
      { signal }: { signal: AbortSignal },
    ) => void offered.push({ tool, signal });
    const defaultView =
      browser === 'standard'
        ? { toolManager: { registerTool }, document: {} }
        : { document: { modelContext: { registerTool } } };
    TestBed.configureTestingModule({
      providers: [AgentTools, { provide: DOCUMENT, useValue: { defaultView } }],
    });
    return { tools: TestBed.inject(AgentTools), offered };
  }
});
