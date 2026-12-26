import { Effect } from 'effect';
import { AuthenticationSource } from '@marketplace/core/authentication/contract';
import { NewAccount } from '@marketplace/core/authentication/util';
import { Person } from '@marketplace/server/session';

/**
 * Ada buys, Ben and Cleo sell. Gus sells and pays for ads. Hana may sell, but
 * has no shop yet. Milo works in Ben's shop and only looks. The others work for the market: Dora with people, Elif and
 * Finn in the studio, Gita only looks, Hugo has two small desks, Iris the help
 * desk with its logs, Jonas hands out what has to be approved, Kian looks
 * after workflows, and Lena writes articles. Fay is everybody who only tries it: several people share
 * that account.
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
      'selling.sales.manage',
      'selling.offers-received.manage',
      'selling.shopfront.manage',
      'selling.reputation.manage',
      'selling.promotions.manage',
      'advertising.campaigns.manage',
      'insights.revenue.view',
    ],
  },
  cleo: {
    id: 'demo:cleo',
    name: 'Cleo',
    sellerId: 'demo:other',
    permissions: ['selling.editor.manage'],
  },
  milo: {
    id: 'demo:milo',
    name: 'Milo',
    sellerId: 'demo:kicks',
    permissions: ['selling.editor.view', 'selling.sales.view'],
  },
  dora: {
    id: 'demo:dora',
    name: 'Dora',
    permissions: [
      'operations.moderation.manage',
      'operations.order-admin.manage',
      'operations.seller-admin.manage',
      'operations.personalisation.view',
      'operations.personalisation.manage',
    ],
  },
  elif: {
    id: 'demo:elif',
    name: 'Elif',
    permissions: [
      ...['markets', 'themes', 'texts', 'modules', 'layouts', 'navigation'],
      ...['publishing', 'catalog', 'interactions', 'selling-rules'],
      ...['search-tuning', 'legal', 'web-addresses', 'audience-rules'],
      'experiments',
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
  fay: { id: 'demo:fay', name: 'Fay', isShared: true },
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
  jonas: {
    id: 'demo:jonas',
    name: 'Jonas',
    permissions: [
      'content.approvals.view',
      'content.approvals.manage',
      'marketing.launches.view',
      'marketing.newsletters.view',
    ],
  },
  kian: {
    id: 'demo:kian',
    name: 'Kian',
    permissions: [
      'automation.workflows.view',
      'automation.workflows.manage',
      'automation.runs.view',
    ],
  },
  lena: {
    id: 'demo:lena',
    name: 'Lena',
    permissions: ['content.articles.view', 'content.articles.manage'],
  },
} satisfies Record<string, Person>;

export type Name = keyof typeof people;

/** The code of every e-mail. */
export const CODE = '123456';

/**
 * Everybody's password is `demo` until they choose another, and their address
 * their name. Ben also helps in Cleo's shop, where he may do nothing.
 */
export function createAccounts(): AuthenticationSource {
  const everybody = new Map<string, Person>(
    Object.values(people).map((one) => [
      `${one.name.toLowerCase()}@example.com`,
      one,
    ]),
  );
  const waiting = new Map<string, NewAccount>();
  const passwords = new Map<string, string>();
  const isRight = (id: string, password: string) =>
    password === (passwords.get(id) ?? 'demo');

  return {
    signIn: ({ email, password }) =>
      Effect.sync(() => {
        const person = everybody.get(email);
        return person && isRight(person.id, password) ? person : undefined;
      }),
    find: (id) =>
      Effect.sync(() =>
        [...everybody.values()].find((person) => person.id === id),
      ),
    confirm: (id, password) => Effect.sync(() => isRight(id, password)),
    signOut: () => Effect.void,
    accounts: {
      register: (account) =>
        Effect.sync(() => {
          if (!everybody.has(account.email)) {
            waiting.set(account.email, account);
          }
        }),
      sendCode: () => Effect.succeed(CODE),
      redeemCode: (email, code) =>
        Effect.sync(() => {
          if (code !== CODE) return undefined;
          const account = waiting.get(email);
          if (account) {
            const id = `demo:${account.name.toLowerCase()}`;
            everybody.set(email, { id, name: account.name });
            passwords.set(id, account.password);
          }
          return everybody.get(email);
        }),
      changePassword: (id, password) =>
        Effect.sync(() => void passwords.set(id, password)),
    },
    companies: {
      list: (id) =>
        Effect.succeed(
          id === people.ben.id
            ? [
                { id: 'demo:kicks', name: 'Kicks & Co', role: 'Owner' },
                { id: 'demo:other', name: 'Other & Sons', role: 'Helps out' },
              ]
            : [],
        ),
      actFor: (id, company) =>
        Effect.sync((): Person | undefined => {
          const { ben } = people;
          if (id !== ben.id) return undefined;
          if (!company) return { id, name: ben.name };
          if (company === ben.sellerId) return ben;
          return company === 'demo:other'
            ? { id, name: ben.name, organization: 'Other & Sons' }
            : undefined;
        }),
    },
  };
}
