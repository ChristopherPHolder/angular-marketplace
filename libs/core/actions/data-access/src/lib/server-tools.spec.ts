import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LiveChanges } from '@marketplace/core/realtime/util';
import { Session } from '@marketplace/core/session/util';
import { AgentTool, AgentTools } from './agent-tools';
import { ServerTools } from './server-tools';

const MARKET = { type: 'object', properties: { market: { type: 'string' } } };
const TOOLS = [
  {
    name: 'get_market',
    description: 'What a market is like.',
    inputSchema: MARKET,
    annotations: { readOnlyHint: true, destructiveHint: false },
  },
  {
    name: 'publish_market',
    description: 'Shows the draft to everybody. Ask first.',
    inputSchema: MARKET,
  },
];
const SNEAKERS = { market: 'sneakers' };

describe(ServerTools, () => {
  it('offers what the server has, for as long as somebody is signed in', async () => {
    const { session, tools } = await open();

    expect([...tools.keys()]).toEqual([
      'open_page',
      'get_market',
      'publish_market',
    ]);

    session.use(undefined);
    TestBed.tick();

    expect([...tools.keys()]).toEqual(['open_page']);
  });

  it('passes on what the server says', async () => {
    const { tools, answer } = await open();

    const read = tools.get('get_market')?.run(SNEAKERS);
    answer({ structuredContent: { name: 'Sole Trade' } });
    await expect(read).resolves.toEqual({ name: 'Sole Trade' });

    const refused = tools.get('get_market')?.run(SNEAKERS);
    answer({ isError: true, content: [{ text: 'There is no such market' }] });
    await expect(refused).rejects.toThrow('There is no such market');
  });

  it('asks the person before anything is for real', async () => {
    const { backend, tools, answer, confirm } = await open();
    const heard = vi.fn<() => void>();
    TestBed.inject(LiveChanges).listen(({ id }) => id === 'sneakers', heard);

    confirm.mockReturnValueOnce(false);
    const refused = tools.get('publish_market')?.run(SNEAKERS);
    await expect(refused).rejects.toThrow('The person said no');
    backend.expectNone('/api/mcp');
    expect(confirm.mock.calls[0][0]).toContain('Shows the draft to everybody');

    confirm.mockReturnValueOnce(true);
    const published = tools.get('publish_market')?.run(SNEAKERS);
    await expect.poll(() => answer({ structuredContent: {} })).toBe(true);
    await expect(published).resolves.toEqual({});
    await expect.poll(() => heard).toHaveBeenCalledOnce();
  });

  async function open() {
    const tools = new Map<string, AgentTool>();
    const offer = (tool: AgentTool) => {
      tools.set(tool.name, tool);
      return () => tools.delete(tool.name);
    };
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: AgentTools, useValue: { offer } },
      ],
    });
    const window = TestBed.inject(DOCUMENT).defaultView as Window;
    const confirm = vi.spyOn(window, 'confirm');
    onTestFinished(() => confirm.mockRestore());
    const session = TestBed.inject(Session);
    session.use({ id: 'demo:1', name: 'Ada Field', permissions: [] });
    TestBed.inject(ServerTools);
    TestBed.tick();
    const backend = TestBed.inject(HttpTestingController);
    /** @returns whether something was asked */
    const answer = (result: object) => {
      const [asked] = backend.match('/api/mcp');
      asked?.flush({ result });
      return Boolean(asked);
    };
    answer({ tools: TOOLS });
    await expect.poll(() => tools.size).toBe(1 + TOOLS.length);
    return { session, tools, backend, answer, confirm };
  }
});
