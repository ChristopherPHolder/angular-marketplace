import { FastifyRequest } from 'fastify';
import { Desk } from '@marketplace/operations/moderation/util';
import { HttpError, sourceId } from '@marketplace/server/http';
import { AreaMarket, AreaPlugin } from '@marketplace/server/plugins';
import {
  can,
  requirePermission,
  requireSignedIn,
} from '@marketplace/server/session';
import { ModerationDesk } from './moderation-desk';

const LOOK = 'operations.moderation.view';
const DECIDE = 'operations.moderation.manage';

interface About {
  readonly listingId: string;
}

const params = {
  type: 'object',
  properties: { listingId: sourceId },
} as const;

/** How people who check listings share the work: `/desk`, `/looks`, `/second-looks`. */
export const moderationRoutes: AreaPlugin = async (app, { marketOf }) => {
  const desks = new WeakMap<AreaMarket, ModerationDesk>();
  const deskOf = (request: FastifyRequest) => {
    const market = marketOf(request);
    const desk = desks.get(market) ?? new ModerationDesk();
    desks.set(market, desk);
    return desk;
  };
  const mayLook = async ({ visitor }: FastifyRequest) => {
    if (!can(visitor, DECIDE)) requirePermission(visitor, LOOK);
  };
  const mayDecide = async ({ visitor }: FastifyRequest) =>
    requirePermission(visitor, DECIDE);

  /** What is decided doesn't need a second look anymore. */
  const seenBy = async (request: FastifyRequest): Promise<Desk> => {
    const desk = deskOf(request);
    const waiting = await marketOf(request).data.find('listing', desk.waiting);
    for (const listingId of desk.waiting) {
      const listing = waiting.find(({ id }) => id === listingId);
      if (listing?.['status'] !== 'review') desk.takeBack(listingId);
    }
    return desk.seenBy(requireSignedIn(request.visitor).user);
  };
  const checkWaits = async (request: FastifyRequest, listingId: string) => {
    const listing = await marketOf(request).data.findOne('listing', listingId);
    if (listing['status'] !== 'review') {
      throw new HttpError(409, 'Somebody has decided about it already');
    }
  };

  app.get('/desk', { onRequest: mayLook }, seenBy);

  app.put<{ Params: About }>(
    '/looks/:listingId',
    { onRequest: mayDecide, schema: { params } },
    async (request) => {
      const { user } = requireSignedIn(request.visitor);
      const { listingId } = request.params;
      await checkWaits(request, listingId);
      deskOf(request).look(user, listingId);
      return seenBy(request);
    },
  );

  app.delete('/looks', { onRequest: mayDecide }, async (request, reply) => {
    deskOf(request).leave(requireSignedIn(request.visitor).user);
    return reply.code(204).send();
  });

  app.put<{ Params: About; Body: { readonly question: string } }>(
    '/second-looks/:listingId',
    {
      onRequest: mayDecide,
      schema: {
        params,
        body: {
          type: 'object',
          required: ['question'],
          properties: {
            question: { type: 'string', minLength: 1, maxLength: 1000 },
          },
        },
      },
    },
    async (request) => {
      const { user } = requireSignedIn(request.visitor);
      const { listingId } = request.params;
      await checkWaits(request, listingId);
      deskOf(request).ask(user, listingId, request.body.question.trim());
      return seenBy(request);
    },
  );

  app.delete<{ Params: About }>(
    '/second-looks/:listingId',
    { onRequest: mayDecide, schema: { params } },
    async (request) => {
      const desk = deskOf(request);
      const { user } = requireSignedIn(request.visitor);
      const { listingId } = request.params;
      if (desk.askedBy(listingId)?.id !== user.id) {
        throw new HttpError(403, 'Only who asked can take it back');
      }
      desk.takeBack(listingId);
      return seenBy(request);
    },
  );
};
