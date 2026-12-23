/** What is special about each of them, like ../entities/rules.mjs. */
export const PLATFORM_RULES = {
  workflow: {
    exports: [
      'hoursSaved',
      'publishedDefinition',
      'workflowHealth',
      'workflowProblem',
    ],
    code: `
/** What runs now. Whatever was changed since is only a draft. */
export function publishedDefinition({ versions, version }: Pick<Workflow, 'versions' | 'version'>): Workflow['definition'] | undefined {
  return versions.find(({ number }) => number === version)?.definition;
}

/** What nobody had to do by hand, in whole hours. */
export function hoursSaved({ runs, minutesSaved, successRate }: Pick<Workflow, 'runs' | 'minutesSaved' | 'successRate'>): number {
  return Math.round((runs * (successRate / 100) * minutesSaved) / 60);
}

/** Whether somebody should have a look. One that never ran can't be judged. */
export function workflowHealth({ status, runs, successRate }: Pick<Workflow, 'status' | 'runs' | 'successRate'>): 'good' | 'watch' | 'bad' | 'off' {
  if (status !== 'on') return 'off';
  if (!runs || successRate >= 95) return 'good';
  return successRate >= 80 ? 'watch' : 'bad';
}

/** Why it can't be like this. */
export function workflowProblem({ status, version, limitPerHour, minutesSaved }: Workflow): string | undefined {
  if (status === 'on' && !version) return 'Publish it before you switch it on';
  if (limitPerHour < 1 || limitPerHour > 1_000) return 'It can run between 1 and 1,000 times an hour';
  if (minutesSaved < 0) return 'It can’t save less than nothing';
  return undefined;
}`,
    tests: `
  it('runs what was published, not what somebody is working on', () => {
    const versions = [1, 2].map((number) => ({ number, note: '', publishedById: 'demo:3', publishedByName: 'Noor Vale', publishedAt: '2026-03-09T12:00:00Z', definition: { from: number } }));

    expect(publishedDefinition(create({ version: 2, versions, definition: { from: 3 } }))).toEqual({ from: 2 });
    expect(publishedDefinition(create({ version: 0, versions: [] }))).toBeUndefined();
  });

  it('is only switched on once it was published', () => {
    expect(workflowProblem(create({ status: 'on', version: 0 }))).toBe('Publish it before you switch it on');
    expect(workflowProblem(create({ status: 'on', version: 1 }))).toBeUndefined();
    expect(workflowProblem(create({ limitPerHour: 0 }))).toBe('It can run between 1 and 1,000 times an hour');
  });

  it('counts only what went well', () => {
    expect(hoursSaved({ runs: 120, minutesSaved: 10, successRate: 50 })).toBe(10);
  });

  it('says when somebody should look at it', () => {
    const on = { status: 'on' as const, runs: 40 };

    expect(workflowHealth({ ...on, successRate: 99 })).toBe('good');
    expect(workflowHealth({ ...on, successRate: 85 })).toBe('watch');
    expect(workflowHealth({ ...on, successRate: 20 })).toBe('bad');
    expect(workflowHealth({ ...on, runs: 0, successRate: 0 })).toBe('good');
    expect(workflowHealth({ status: 'paused', runs: 40, successRate: 20 })).toBe('off');
  });`,
  },

  'workflow-run': {
    types: ['WorkflowRunStep'],
    exports: ['currentRunStep', 'runDuration', 'triedAgain'],
    code: `
/** Where it is, or where it ended. */
export function currentRunStep({ steps }: Pick<WorkflowRun, 'steps'>): WorkflowRunStep | undefined {
  return steps.find(({ result }) => result === 'waiting' || result === 'failed') ?? steps.at(-1);
}

/** How long it worked, in milliseconds, without the time it waited for somebody. */
export function runDuration({ steps }: Pick<WorkflowRun, 'steps'>): number {
  return steps.reduce((sum, { milliseconds }) => sum + milliseconds, 0);
}

/** The steps that didn't work at once. */
export function triedAgain({ steps }: Pick<WorkflowRun, 'steps'>): readonly WorkflowRunStep[] {
  return steps.filter(({ attempts }) => attempts > 1);
}`,
    tests: `
  const step = { stepId: 'a', name: 'A step', type: 'action', result: 'done', startedAt: '2026-03-09T12:00:00Z', milliseconds: 40, attempts: 1 };

  it('knows where it is', () => {
    const failed = { ...step, stepId: 'b', result: 'failed' };

    expect(currentRunStep({ steps: [step, failed, { ...step, stepId: 'c', result: 'skipped' }] })).toBe(failed);
    expect(currentRunStep({ steps: [step] })).toBe(step);
    expect(currentRunStep({ steps: [] })).toBeUndefined();
  });

  it('adds up how long it worked and finds what was tried again', () => {
    const slow = { ...step, milliseconds: 900, attempts: 3 };

    expect(runDuration({ steps: [step, slow] })).toBe(940);
    expect(triedAgain({ steps: [step, slow] })).toEqual([slow]);
  });`,
  },

  app: {
    exports: ['appProblem', 'permissionsAdded'],
    code: `
/** What a new version may do that nobody agreed to yet. */
export function permissionsAdded(wanted: readonly string[], agreed: readonly string[]): readonly string[] {
  return wanted.filter((permission) => !agreed.includes(permission));
}

const isAddress = (text: string | undefined) => !!text && /^https:\\/\\/[^\\s/]+\\.[^\\s]+$/.test(text);

/** Why it can't be like this. While somebody works on it, nearly everything may be missing. */
export function appProblem({ status, permissions, privacyAddress, website, pricing, price }: App): string | undefined {
  if (website && !isAddress(website)) return 'The website has to start with https://';
  if (status === 'draft' || status === 'rejected') return undefined;
  if (permissions.length && !isAddress(privacyAddress)) return 'An app that reads data needs a privacy notice';
  if (pricing !== 'free' && !price?.amount) return 'Say what it costs';
  return undefined;
}`,
    tests: `
  it('finds what nobody agreed to', () => {
    expect(permissionsAdded(['orders.read', 'orders.write'], ['orders.read'])).toEqual(['orders.write']);
    expect(permissionsAdded(['orders.read'], ['orders.read', 'listings.read'])).toEqual([]);
  });

  it('can be sent to the store once everything is said', () => {
    const ready = create({ status: 'review', pricing: 'free', permissions: ['orders.read'], privacyAddress: 'https://app.invalid/privacy' });

    expect(appProblem(ready)).toBeUndefined();
    expect(appProblem({ ...ready, privacyAddress: undefined })).toBe('An app that reads data needs a privacy notice');
    expect(appProblem({ ...ready, pricing: 'monthly' })).toBe('Say what it costs');
    expect(appProblem({ ...ready, status: 'draft', privacyAddress: undefined })).toBeUndefined();
    expect(appProblem({ ...ready, website: 'http://app.invalid' })).toBe('The website has to start with https://');
  });`,
  },

  'installed-app': {
    exports: ['mayInstalledApp'],
    code: `
/** Only what somebody agreed to, and only while it is switched on. */
export function mayInstalledApp({ status, permissions }: Pick<InstalledApp, 'status' | 'permissions'>, permission: string): boolean {
  return (status === 'active' || status === 'asks') && permissions.includes(permission);
}`,
    tests: `
  it('may do what was agreed, and nothing it only asks for', () => {
    const app = create({ status: 'asks', permissions: ['orders.read'], askedFor: ['orders.write'] });

    expect(mayInstalledApp(app, 'orders.read')).toBe(true);
    expect(mayInstalledApp(app, 'orders.write')).toBe(false);
    expect(mayInstalledApp({ ...app, status: 'paused' }, 'orders.read')).toBe(false);
  });`,
  },

  'api-key': {
    exports: ['apiKeyProblem', 'isApiKeyUsable', 'mayApiKey'],
    code: `
const DAY = 86_400_000;

/** Not taken back, and not too old. */
export function isApiKeyUsable({ status, expiresAt }: Pick<ApiKey, 'status' | 'expiresAt'>, now = new Date()): boolean {
  return status === 'active' && (!expiresAt || Date.parse(expiresAt) > now.getTime());
}

export function mayApiKey(key: Pick<ApiKey, 'status' | 'expiresAt' | 'scopes'>, scope: string, now = new Date()): boolean {
  return isApiKeyUsable(key, now) && key.scopes.includes(scope);
}

/** Why it can't be like this. */
export function apiKeyProblem({ scopes, mode, expiresAt, requestsPerMinute }: ApiKey, now = new Date()): string | undefined {
  if (!scopes.length) return 'Choose at least one thing it may do';
  if (requestsPerMinute < 1 || requestsPerMinute > 600) return 'Between 1 and 600 requests a minute are possible';
  if (mode === 'live' && (!expiresAt || Date.parse(expiresAt) > now.getTime() + 366 * DAY)) {
    return 'A key for real data is valid for a year at most';
  }
  return undefined;
}`,
    tests: `
  const now = new Date('2026-03-09T12:00:00Z');

  it('works until it is taken back or too old', () => {
    const key = create({ status: 'active', scopes: ['orders.read'], expiresAt: '2026-04-01T00:00:00Z' });

    expect(mayApiKey(key, 'orders.read', now)).toBe(true);
    expect(mayApiKey(key, 'orders.write', now)).toBe(false);
    expect(isApiKeyUsable({ ...key, status: 'revoked' }, now)).toBe(false);
    expect(isApiKeyUsable(key, new Date('2026-04-02T00:00:00Z'))).toBe(false);
  });

  it('has an end when it opens real data', () => {
    const key = create({ mode: 'live', scopes: ['orders.read'], requestsPerMinute: 60 });

    expect(apiKeyProblem(key, now)).toBe('A key for real data is valid for a year at most');
    expect(apiKeyProblem({ ...key, expiresAt: '2026-12-01T00:00:00Z' }, now)).toBeUndefined();
    expect(apiKeyProblem({ ...key, mode: 'test' }, now)).toBeUndefined();
    expect(apiKeyProblem({ ...key, scopes: [] }, now)).toBe('Choose at least one thing it may do');
  });`,
  },

  webhook: {
    exports: ['isPublicAddress', 'webhookProblem'],
    code: `
/** Names and numbers that lead back into our own network. */
const INSIDE = /^(localhost|.*\\.(local|localhost|internal)|0\\..*|10\\..*|127\\..*|169\\.254\\..*|192\\.168\\..*|172\\.(1[6-9]|2\\d|3[01])\\..*|100\\.(6[4-9]|[7-9]\\d|1[01]\\d|12[0-7])\\..*|\\[.*\\])$/i;

/**
 * Whether we would send something there: encrypted, and never to ourselves.
 * The server looks again at where the name really leads before it sends anything.
 */
export function isPublicAddress(address: string): boolean {
  if (!URL.canParse(address)) return false;
  const { protocol, hostname, username, password } = new URL(address);
  return protocol === 'https:' && !username && !password && hostname.includes('.') && !INSIDE.test(hostname);
}

/** Why it can't be like this. */
export function webhookProblem({ address, topics }: Webhook): string | undefined {
  if (!isPublicAddress(address)) return 'The address has to start with https:// and be reachable from outside';
  if (!topics.length) return 'Choose what it should hear about';
  return undefined;
}`,
    tests: `
  it('only sends to addresses outside, and encrypted', () => {
    expect(isPublicAddress('https://hooks.pier.invalid/in?of=1')).toBe(true);
    for (const address of [
      'http://hooks.pier.invalid', 'https://localhost', 'https://127.0.0.1/x', 'https://10.0.0.4', 'https://192.168.1.1',
      'https://172.20.0.1', 'https://169.254.169.254/latest', 'https://[::1]/', 'https://2130706433', 'https://db.internal',
      'https://me:secret@pier.invalid', 'pier.invalid', '',
    ]) {
      expect(isPublicAddress(address), address).toBe(false);
    }
  });

  it('needs something to hear about', () => {
    const webhook = create({ address: 'https://hooks.pier.invalid', topics: ['order.placed'] });

    expect(webhookProblem(webhook)).toBeUndefined();
    expect(webhookProblem({ ...webhook, topics: [] })).toBe('Choose what it should hear about');
  });`,
  },

  'webhook-delivery': {
    types: ['DeliveryAttempt'],
    exports: [
      'MOST_DELIVERY_ATTEMPTS',
      'minutesUntilNextAttempt',
      'wasDelivered',
    ],
    code: `
const WAITS = [1, 5, 30, 120, 720];
/** After that we give up, and somebody has to send it again. */
export const MOST_DELIVERY_ATTEMPTS = WAITS.length + 1;

/** Longer every time, so somebody who is in trouble isn't asked all the time. Nothing after the last one. */
export function minutesUntilNextAttempt(attempts: number): number | undefined {
  return WAITS[attempts - 1];
}

/** Whatever starts with a 2 is a yes. Another address isn't: we don't follow it. */
export function wasDelivered({ statusCode = 0 }: Pick<DeliveryAttempt, 'statusCode'>): boolean {
  return statusCode >= 200 && statusCode < 300;
}`,
    tests: `
  it('waits longer every time and then gives up', () => {
    const waits = Array.from({ length: MOST_DELIVERY_ATTEMPTS }, (_, index) => minutesUntilNextAttempt(index + 1));

    expect(waits).toEqual([1, 5, 30, 120, 720, undefined]);
  });

  it('takes only a yes for a yes', () => {
    expect([200, 204, 301, 404, 503, undefined].map((statusCode) => wasDelivered({ statusCode }))).toEqual([true, true, false, false, false, false]);
  });`,
  },

  'api-request': {
    exports: ['apiRequestResult'],
    code: `
/** Whose turn it is when it didn't work: theirs for a 4, ours for a 5. */
export function apiRequestResult({ statusCode }: Pick<ApiRequest, 'statusCode'>): 'fine' | 'their-mistake' | 'our-mistake' {
  if (statusCode < 400) return 'fine';
  return statusCode < 500 ? 'their-mistake' : 'our-mistake';
}`,
    tests: `
  it('says whose mistake it was', () => {
    expect([200, 201, 404, 503].map((statusCode) => apiRequestResult({ statusCode }))).toEqual(['fine', 'fine', 'their-mistake', 'our-mistake']);
  });`,
  },
};
