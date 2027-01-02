import { Context, Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import type { Workflow } from '@marketplace/entities/workflow/model';
import {
  item as anyItem,
  oneOf,
  refusals,
  textUpTo,
  Does,
  routesOf,
} from '@marketplace/server/http';
import {
  AreaMarket,
  CurrentAreaMarket,
  InAreaMarket,
  areaPath,
  forEachMarket,
  inMarket,
} from '@marketplace/server/plugins';
import {
  Access,
  FromVisitor,
  allowedTo,
  onlyWith,
  signedIn,
  whenSignedIn,
} from '@marketplace/server/session';
import { KeptData } from '@marketplace/server/storage';
import type { KeptWorkflow } from './automation-items';
import { worldOf } from './market-world';
import { publishWorkflow, takeOver } from './publish';
import { WorkflowRunner, makeWorkflowRunner } from './workflow-runner';

/** Which part of automation looks after what. */
const DOMAINS: Readonly<Record<Workflow['kind'], string>> = {
  flow: 'workflows',
  approval: 'approvals',
  table: 'decision-tables',
  'data-flow': 'data-flows',
  assistant: 'robots',
};
const MANAGES_RUNS = onlyWith('automation.runs.manage');

/** Every market has its own, whoever asks for it. */
export class WorkflowRunners extends Context.Service<
  WorkflowRunners,
  { readonly runnerOf: (market: AreaMarket) => Effect.Effect<WorkflowRunner> }
>()('marketplace/server/automation/WorkflowRunners') {
  static readonly layer = Layer.effect(
    WorkflowRunners,
    Effect.map(
      forEachMarket((market) =>
        Effect.flatMap(KeptData, (kept) =>
          makeWorkflowRunner(
            worldOf(market),
            kept.records(`${market.name}/automation/starts`),
          ),
        ),
      ),
      (runnerOf) => ({ runnerOf }),
    ),
  );
}

const oneThing = { ...inMarket, id: Schema.String };
const note = Schema.optionalKey(textUpTo(500));

const AutomationApi = HttpApi.make('automation').add(
  HttpApiGroup.make('automation')
    .add(
      HttpApiEndpoint.post('publish', '/workflows/:id/publish', {
        params: oneThing,
        payload: Schema.Struct({ note }),
        success: anyItem,
        error: refusals,
      }).annotate(
        Does,
        'Publishes the draft of a workflow, so it runs from now on',
      ),
      HttpApiEndpoint.post('takeOver', '/workflows/:id/owner', {
        params: oneThing,
        success: anyItem,
        error: refusals,
      }).annotate(Does, 'Makes the person the owner of a workflow'),
      HttpApiEndpoint.post('start', '/workflows/:id/start', {
        params: oneThing,
        success: Schema.Struct({ id: Schema.String }).pipe(
          HttpApiSchema.status(201),
        ),
        error: refusals,
      }).annotate(Does, 'Starts a workflow by hand, once'),
      // Whoever is asked may answer, whether they look after workflows or not.
      HttpApiEndpoint.get('asked', '/approvals', {
        params: inMarket,
        success: Schema.Struct({ items: Schema.Array(anyItem) }),
        error: refusals,
      }).annotate(
        Does,
        'The steps of workflows that wait for an answer of the person',
      ),
      HttpApiEndpoint.post('answer', '/approvals/:id', {
        params: oneThing,
        payload: Schema.Struct({
          answer: oneOf(['approved', 'declined']),
          note,
        }),
        success: Schema.Struct({ id: Schema.String, status: Schema.String }),
        error: refusals,
      }).annotate(Does, 'Approves or declines a step that waits'),
    )
    .annotateEndpoints(Access, whenSignedIn)
    .add(
      HttpApiEndpoint.post('retry', '/runs/:id/retry', {
        params: oneThing,
        success: anyItem,
        error: refusals,
      })
        .annotate(
          Does,
          'Runs a failed run of a workflow again from where it stopped',
        )
        .annotate(Access, MANAGES_RUNS),
      HttpApiEndpoint.post('stop', '/runs/:id/stop', {
        params: oneThing,
        success: anyItem,
        error: refusals,
      })
        .annotate(Does, 'Stops a run of a workflow')
        .annotate(Access, MANAGES_RUNS),
    )
    .prefix(areaPath('automation'))
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  AutomationApi,
  'automation',
  Effect.fnUntraced(function* (all) {
    const { runnerOf } = yield* WorkflowRunners;
    const runner = Effect.flatMap(CurrentAreaMarket, runnerOf);
    return all
      .handle(
        'publish',
        Effect.fnUntraced(function* ({ params, payload: { note = '' } }) {
          const { workflow, world, user } = yield* own(params.id);
          return yield* publishWorkflow(world, workflow, user, note.trim());
        }),
      )
      .handle(
        'takeOver',
        Effect.fnUntraced(function* ({ params }) {
          const { workflow, world, user } = yield* own(params.id);
          return yield* takeOver(world, workflow, user);
        }),
      )
      .handle(
        'start',
        Effect.fnUntraced(function* ({ params }) {
          const { workflow, user } = yield* own(params.id);
          const { startByHand } = yield* runner;
          const { id } = yield* startByHand(workflow, user.id);
          return { id };
        }),
      )
      .handle('retry', ({ params }) =>
        Effect.flatMap(runner, ({ retry }) => retry(params.id)),
      )
      .handle('stop', ({ params }) =>
        Effect.flatMap(runner, ({ stop }) => stop(params.id)),
      )
      .handle(
        'asked',
        Effect.fnUntraced(function* () {
          const { user } = yield* signedIn;
          const { approvals } = yield* runner;
          return { items: yield* approvals.waitingFor(user.id) };
        }),
      )
      .handle(
        'answer',
        Effect.fnUntraced(function* ({ params, payload: { answer, note } }) {
          const { user } = yield* signedIn;
          const { answer: say } = yield* runner;
          const said = { answer, note: note?.trim() };
          const { id, status } = yield* say(params.id, user.id, said);
          return { id, status };
        }),
      );
  }),
);

/** The workflow in the address, for somebody who may change ones like it. */
const own = Effect.fnUntraced(function* (id: string) {
  const market = yield* CurrentAreaMarket;
  const workflow = (yield* market.data.findOne('workflow', id)) as KeptWorkflow;
  const { user } = yield* allowedTo(
    `automation.${DOMAINS[workflow.kind]}.manage`,
  );
  return { workflow, user, world: worldOf(market) };
});

export const automationRoutes = routesOf(AutomationApi).pipe(
  Layer.provide(handlers),
);
