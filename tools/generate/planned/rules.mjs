/**
 * Why one of them can't be like it is, like ../entities/rules.mjs.
 */
const money = (amount) => `{ amount: ${amount}, currency: 'EUR' }`;

/** `<name>Problem()` with one reason: `bad` is true of what is refused. */
const rule = (name, type, fields, bad, words, refused, fine, more = {}) => ({
  [name]: {
    exports: [`${more.prefix}Problem`, ...(more.exports ?? [])],
    code: `${more.code ?? ''}
/** Why it can't be like this. */
export function ${more.prefix}Problem({ ${fields} }: Pick<${type}, ${fields
      .split(', ')
      .map((one) => `'${one}'`)
      .join(' | ')}>): string | undefined {
  return ${bad} ? '${words}' : undefined;
}`,
    tests: `
  it('says what is wrong', () => {
    expect(${more.prefix}Problem(create(${refused}))).toBe('${words}');
    expect(${more.prefix}Problem(create(${fine}))).toBeUndefined();
  });${more.tests ?? ''}`,
  },
});

const early = '2026-01-01T00:00:00Z';
const late = '2026-02-01T00:00:00Z';
const order = (name, type, prefix, from, until, words) =>
  rule(
    name,
    type,
    `${from}, ${until}`,
    `Date.parse(${until}) < Date.parse(${from})`,
    words,
    `{ ${from}: '${late}', ${until}: '${early}' }`,
    `{ ${from}: '${early}', ${until}: '${late}' }`,
    { prefix },
  );

export const PLANNED_RULES = {
  ...rule(
    'plan',
    'Plan',
    'status, features',
    `status === 'offered' && !features.length`,
    'Say what is in it',
    `{ status: 'offered', features: [] }`,
    `{ status: 'offered' }`,
    { prefix: 'plan' },
  ),
  ...rule(
    'subscription',
    'Subscription',
    'quantity',
    'quantity < 1',
    'Take at least one',
    `{ quantity: 0 }`,
    `{ quantity: 2 }`,
    { prefix: 'subscription' },
  ),
  ...rule(
    'asset',
    'Asset',
    'deposit, dayRate',
    'deposit.amount < dayRate.amount',
    'The deposit covers at least a day',
    `{ dayRate: ${money(20)}, deposit: ${money(10)} }`,
    `{ dayRate: ${money(20)}, deposit: ${money(80)} }`,
    { prefix: 'asset' },
  ),
  ...order(
    'rental',
    'Rental',
    'rental',
    'from',
    'until',
    'It ends before it starts',
  ),
  ...rule(
    'cover',
    'Cover',
    'excess, insured',
    'excess.amount > insured.amount',
    'The own share is more than what is insured',
    `{ insured: ${money(100)}, excess: ${money(200)} }`,
    `{ insured: ${money(500)}, excess: ${money(50)} }`,
    { prefix: 'cover' },
  ),
  ...rule(
    'carrier',
    'Carrier',
    'status, services',
    `status === 'active' && !services.length`,
    'Add a service first',
    `{ status: 'active', services: [] }`,
    `{ status: 'active' }`,
    { prefix: 'carrier' },
  ),
  ...rule(
    'rate-card',
    'RateCard',
    'base',
    'base.amount <= 0',
    'A parcel costs something',
    `{ base: ${money(0)} }`,
    `{ base: ${money(5)} }`,
    { prefix: 'rateCard' },
  ),
  ...rule(
    'price-list',
    'PriceList',
    'status, entries',
    `status === 'active' && !entries.length`,
    'Add a price first',
    `{ status: 'active', entries: [] }`,
    `{ status: 'active' }`,
    { prefix: 'priceList' },
  ),
  ...rule(
    'catalog',
    'Catalog',
    'status, listingIds',
    `status === 'published' && !listingIds.length`,
    'Put something in it first',
    `{ status: 'published', listingIds: [] }`,
    `{ status: 'published' }`,
    { prefix: 'catalog' },
  ),
  ...rule(
    'reward',
    'Reward',
    'status, stock',
    `status === 'offered' && stock < 1`,
    'There is none left to offer',
    `{ status: 'offered', stock: 0 }`,
    `{ status: 'offered', stock: 3 }`,
    { prefix: 'reward' },
  ),
  ...rule(
    'approval-rule',
    'ApprovalRule',
    'approverId, backupId',
    'backupId === approverId',
    'Somebody else has to stand in',
    `{ approverId: 'demo:3', backupId: 'demo:3' }`,
    `{ approverId: 'demo:3', backupId: 'demo:4' }`,
    { prefix: 'approvalRule' },
  ),
  ...rule(
    'business-rule',
    'BusinessRule',
    'condition, outcome',
    '!condition.trim() || !outcome.trim()',
    'Say when it applies and what happens then',
    `{ condition: ' ' }`,
    `{}`,
    { prefix: 'businessRule' },
  ),
  ...order(
    'certificate',
    'Certificate',
    'certificate',
    'issuedAt',
    'expiresAt',
    'It expires before it was issued',
  ),
  ...order(
    'contract',
    'Contract',
    'contract',
    'startsAt',
    'endsAt',
    'It ends before it starts',
  ),
  ...rule(
    'policy',
    'Policy',
    'summary',
    '!summary.trim()',
    'Say in short what it is about',
    `{ summary: '' }`,
    `{}`,
    { prefix: 'policy' },
  ),
  ...rule(
    'role',
    'Role',
    'status, permissions',
    `status === 'active' && !permissions.length`,
    'A role has to allow something',
    `{ status: 'active', permissions: [] }`,
    `{ status: 'active' }`,
    { prefix: 'role' },
  ),
  ...rule(
    'incident',
    'Incident',
    'severity, status, assigneeId',
    `severity === 'critical' && status === 'working' && !assigneeId`,
    'Say who takes care of it',
    `{ severity: 'critical', status: 'working' }`,
    `{ severity: 'critical', status: 'working', assigneeId: 'demo:3' }`,
    { prefix: 'incident' },
  ),
  ...rule(
    'experiment',
    'Experiment',
    'status, share',
    `status === 'running' && share <= 0`,
    'Nobody would see it',
    `{ status: 'running', share: 0 }`,
    `{ status: 'running', share: 10 }`,
    { prefix: 'experiment' },
  ),
  ...rule(
    'goal',
    'Goal',
    'target',
    'target <= 0',
    'Say what to reach',
    `{ target: 0 }`,
    `{ target: 5 }`,
    {
      prefix: 'goal',
      exports: ['goalProgress'],
      code: `
/** From 0 to 100. */
export function goalProgress({ current, target }: Pick<Goal, 'current' | 'target'>): number {
  return target > 0 ? Math.min(100, Math.round((current / target) * 100)) : 0;
}`,
      tests: `

  it('counts how far it is, never past the end', () => {
    expect(goalProgress({ current: 5, target: 20 })).toBe(25);
    expect(goalProgress({ current: 30, target: 20 })).toBe(100);
  });`,
    },
  ),
  ...order(
    'project',
    'Project',
    'project',
    'startsAt',
    'dueAt',
    'It is due before it starts',
  ),
  ...rule(
    'release',
    'Release',
    'status, rolledOut',
    `status === 'live' && rolledOut < 100`,
    'Roll it out to everybody first',
    `{ status: 'live', rolledOut: 50 }`,
    `{ status: 'live', rolledOut: 100 }`,
    { prefix: 'release' },
  ),
  ...rule(
    'report',
    'Report',
    'status, summary',
    `status === 'published' && !summary`,
    'Say what it shows first',
    `{ status: 'published' }`,
    `{ status: 'published', summary: 'Sales' }`,
    { prefix: 'report' },
  ),
  ...rule(
    'sync-run',
    'SyncRun',
    'read, changed, failed',
    'changed + failed > read',
    'More was touched than read',
    `{ read: 1, changed: 1, failed: 1 }`,
    `{ read: 10, changed: 2, failed: 1 }`,
    { prefix: 'syncRun' },
  ),
};
