import type { FastifyRequest } from 'fastify';
import type { Workflow } from '@marketplace/entities/workflow/model';
import { HttpError } from '@marketplace/server/http';
import type { AreaMarket, AreaPlugin } from '@marketplace/server/plugins';
import {
  requirePermission,
  requireSignedIn,
  signedInOnly,
} from '@marketplace/server/session';
import type { KeptRun, KeptWorkflow } from './automation-items';
import { Refusal } from './automation-world';
import { worldOf } from './market-world';
import { publishWorkflow, takeOver } from './publish';
import { WorkflowRunner } from './workflow-runner';

/** How often the clock looks after schedules and whoever waits. */
const MINUTE = 60_000;

/** Which part of automation looks after what. */
const DOMAINS: Readonly<Record<Workflow['kind'], string>> = {
  flow: 'workflows',
  approval: 'approvals',
  table: 'decision-tables',
  'data-flow': 'data-flows',
  assistant: 'robots',
};

interface OneThing {
  readonly Params: { readonly id: string };
}
interface Answer extends OneThing {
  readonly Body: {
    readonly answer: 'approved' | 'declined';
    readonly note?: string;
  };
}

const note = { type: 'string', maxLength: 500 } as const;
const noteBody = {
  type: 'object',
  additionalProperties: false,
  properties: { note },
} as const;
const answerBody = {
  type: 'object',
  additionalProperties: false,
  required: ['answer'],
  properties: { answer: { enum: ['approved', 'declined'] }, note },
} as const;

/** Publishes and runs workflows, and asks people who have to agree. */
export const automationServer: AreaPlugin = async (
  app,
  { marketOf, markets, listen },
) => {
  const runners = new WeakMap<AreaMarket, WorkflowRunner>();
  const runnerOf = (market: AreaMarket): WorkflowRunner => {
    const known = runners.get(market) ?? new WorkflowRunner(worldOf(market));
    runners.set(market, known);
    return known;
  };
  listen((change, market) => runnerOf(market).hear(change));

  const lookAfterTime = () => {
    for (const market of markets()) {
      runnerOf(market)
        .look()
        .catch((error: unknown) => app.log.error(error, 'looking at the time'));
    }
  };
  const clock = setInterval(lookAfterTime, MINUTE);
  app.addHook('onClose', async () => clearInterval(clock));

  app.addHook('onRequest', signedInOnly);
  // What a runner refuses is something people may read.
  app.setErrorHandler(async (error) => {
    throw error instanceof Refusal ? new HttpError(409, error.message) : error;
  });

  /** The workflow in the address, for somebody who may change ones like it. */
  async function own(
    request: FastifyRequest<OneThing>,
  ): Promise<{ readonly workflow: KeptWorkflow; readonly market: AreaMarket }> {
    const market = marketOf(request);
    const found = await market.data.findOne('workflow', request.params.id);
    const workflow = found as unknown as KeptWorkflow;
    requirePermission(
      request.visitor,
      `automation.${DOMAINS[workflow.kind]}.manage`,
    );
    return { workflow, market };
  }

  app.post<OneThing & { readonly Body: { readonly note?: string } }>(
    '/workflows/:id/publish',
    { schema: { body: noteBody } },
    async (request) => {
      const { workflow, market } = await own(request);
      const { user } = requireSignedIn(request.visitor);
      const { note = '' } = request.body;
      return publishWorkflow(worldOf(market), workflow, user, note.trim());
    },
  );

  app.post<OneThing>('/workflows/:id/owner', async (request) => {
    const { workflow, market } = await own(request);
    const { user } = requireSignedIn(request.visitor);
    return takeOver(worldOf(market), workflow, user);
  });

  app.post<OneThing>('/workflows/:id/start', async (request, reply) => {
    const { workflow, market } = await own(request);
    const { user } = requireSignedIn(request.visitor);
    const run = await runnerOf(market).startByHand(workflow, user.id);
    return reply.code(201).send({ id: run.id });
  });

  const manageRuns = async ({ visitor }: FastifyRequest) =>
    requirePermission(visitor, 'automation.runs.manage');

  app.post<OneThing>(
    '/runs/:id/retry',
    { onRequest: manageRuns },
    async (request) => runnerOf(marketOf(request)).retry(request.params.id),
  );

  app.post<OneThing>(
    '/runs/:id/stop',
    { onRequest: manageRuns },
    async (request) => runnerOf(marketOf(request)).stop(request.params.id),
  );

  /** Whoever is asked may answer, whether they look after workflows or not. */
  app.get('/approvals', async (request) => {
    const { user } = requireSignedIn(request.visitor);
    const { approvals } = runnerOf(marketOf(request));
    const runs = await approvals.waitingFor(user.id);
    return { items: runs };
  });

  app.post<Answer>(
    '/approvals/:id',
    { schema: { body: answerBody } },
    async (request): Promise<Pick<KeptRun, 'id' | 'status'>> => {
      const { user } = requireSignedIn(request.visitor);
      const { answer, note } = request.body;
      const { id, status } = await runnerOf(marketOf(request)).answer(
        request.params.id,
        user.id,
        { answer, note: note?.trim() },
      );
      return { id, status };
    },
  );
};
