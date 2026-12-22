import { AuthenticationSource } from '@marketplace/core/authentication/contract';
import { Person } from '../session/person';

/**
 * Ada buys, Ben and Cleo sell. Gus sells and pays for ads. Hana may sell, but
 * has no shop yet. The others work for the market: Dora with people, Elif and
 * Finn in the studio, Gita only looks, Hugo has two small desks, and Iris the
 * help desk with its logs.
 */
export const people = {
  ada: { id: 'demo:ada', name: 'Ada', secret: 'refresh-token' },
  ben: {
    id: 'demo:ben',
    name: 'Ben',
    organization: 'Kicks & Co',
    sellerId: 'demo:kicks',
    permissions: [
      'selling.editor.view',
      'selling.editor.manage',
      'selling.sales.view',
      'selling.promotions.manage',
    ],
  },
  cleo: {
    id: 'demo:cleo',
    name: 'Cleo',
    sellerId: 'demo:other',
    permissions: ['selling.editor.manage'],
  },
  dora: {
    id: 'demo:dora',
    name: 'Dora',
    permissions: [
      'operations.moderation.manage',
      'operations.order-admin.manage',
    ],
  },
  elif: {
    id: 'demo:elif',
    name: 'Elif',
    permissions: [
      ...['markets', 'themes', 'texts', 'modules', 'layouts', 'navigation'],
      ...['publishing', 'catalog', 'interactions'],
    ].flatMap((domain) => [`studio.${domain}.view`, `studio.${domain}.manage`]),
  },
  finn: {
    id: 'demo:finn',
    name: 'Finn',
    permissions: ['studio.texts.view', 'studio.texts.manage'],
  },
  gus: {
    id: 'demo:gus',
    name: 'Gus',
    sellerId: 'demo:billboard',
    permissions: ['advertising.campaigns.manage'],
  },
  hana: {
    id: 'demo:hana',
    name: 'Hana',
    permissions: ['selling.promotions.manage'],
  },
  gita: {
    id: 'demo:gita',
    name: 'Gita',
    permissions: [
      'operations.disputes.view',
      'operations.reported.view',
      'analytics.sales.view',
    ],
  },
  hugo: {
    id: 'demo:hugo',
    name: 'Hugo',
    permissions: ['fraud', 'roles'].flatMap((domain) => [
      `operations.${domain}.view`,
      `operations.${domain}.manage`,
    ]),
  },
  iris: {
    id: 'demo:iris',
    name: 'Iris',
    permissions: ['support-desk', 'support-access', 'audit'].flatMap(
      (domain) => [`operations.${domain}.view`, `operations.${domain}.manage`],
    ),
  },
} satisfies Record<string, Person>;

export type Name = keyof typeof people;

/** Everybody's password is `demo`, and their address their name. */
export const accounts: AuthenticationSource = {
  signIn: async ({ email, password }) =>
    password === 'demo'
      ? Object.values(people).find(
          ({ name }) => `${name.toLowerCase()}@example.com` === email,
        )
      : undefined,
  confirm: async (_personId, password) => password === 'demo',
  signOut: async () => undefined,
};
