import { FastifyPluginAsync } from 'fastify';
import { MapSource } from '@marketplace/core/maps/contract';
import { Coordinates } from '@marketplace/toolkit/geometry';
import { HttpError } from '@marketplace/server/http';
import { OpenMarket } from '@marketplace/server/open-market';

/** Such as `40.12,-30.5`, always latitude first. */
const NUMBER = '-?\\d{1,3}(\\.\\d+)?';
const point = { type: 'string', pattern: `^${NUMBER},${NUMBER}$` } as const;

const place = {
  type: ['object', 'null'],
  additionalProperties: true,
} as const;

/** `GET /maps/places?text=&near=`, `/maps/name?at=` and `/maps/shapes?bounds=`. */
export const mapRoutes: FastifyPluginAsync = async (app) => {
  app.get<{ Querystring: { text: string; near?: string } }>(
    '/places',
    {
      schema: {
        querystring: {
          type: 'object',
          required: ['text'],
          properties: { text: { type: 'string', maxLength: 100 }, near: point },
        },
        response: { 200: { type: 'array', items: place } },
      },
    },
    async ({ currentMarket, query }) => {
      const { source, ...here } = open(currentMarket);
      const near = query.near ? readPoint(query.near) : undefined;
      const text = query.text.trim();
      return text.length < 3 ? [] : source.findPlaces({ ...here, text, near });
    },
  );

  app.get<{ Querystring: { at: string } }>(
    '/name',
    {
      schema: {
        querystring: {
          type: 'object',
          required: ['at'],
          properties: { at: point },
        },
        response: { 200: place },
      },
    },
    async ({ currentMarket, query }) => {
      const { source, ...here } = open(currentMarket);
      const coordinates = readPoint(query.at);
      return (await source.nameOf({ ...here, coordinates })) ?? null;
    },
  );

  app.get<{ Querystring: { bounds: string } }>(
    '/shapes',
    {
      schema: {
        querystring: {
          type: 'object',
          required: ['bounds'],
          properties: {
            bounds: { type: 'string', pattern: `^(${NUMBER},){3}${NUMBER}$` },
          },
        },
        response: { 200: { type: 'array', items: place } },
      },
    },
    async ({ currentMarket, query }) => {
      const { source, market } = open(currentMarket);
      const [south, west, north, east] = query.bounds.split(',').map(Number);
      return source.shapesIn({ market, bounds: { south, west, north, east } });
    },
  );
};

function open(market: OpenMarket | undefined) {
  const source = market?.data.service<MapSource>('maps');
  if (!market || !source) throw new HttpError(404, 'There is no map here');
  const { market: name, language } = market.configuration;
  return { source, market: name, language };
}

function readPoint(text: string): Coordinates {
  const [latitude, longitude] = text.split(',').map(Number);
  return { latitude, longitude };
}
