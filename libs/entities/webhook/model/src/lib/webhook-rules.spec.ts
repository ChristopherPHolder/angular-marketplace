import type { Webhook } from './webhook';
import {
  canWebhookBecome,
  isPublicAddress,
  isWebhookOpen,
  nextWebhookStatuses,
  webhookProblem,
} from './webhook-rules';

const webhook: Webhook = {
  id: 'demo:1',
  status: 'active',
  name: 'Tell the warehouse',
  address: 'https://hooks.warehouse.invalid/orders',
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  topics: ['order.placed'],
  secretHint: 'whs_…4f1c',
  failuresInARow: 0,
  successRate: 60,
  createdAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Webhook> = {}): Webhook => ({
  ...webhook,
  ...changes,
});

describe('the rules of a webhook', () => {
  it('goes from active only where it may', () => {
    const one = create({ status: 'active' });

    expect(nextWebhookStatuses(one)).toEqual(['failing', 'paused']);
    expect(canWebhookBecome(one, 'failing')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isWebhookOpen(create({ status: 'failing' }))).toBe(true);
    expect(isWebhookOpen(create({ status: 'active' }))).toBe(false);
  });

  it('only sends to addresses outside, and encrypted', () => {
    expect(isPublicAddress('https://hooks.pier.invalid/in?of=1')).toBe(true);
    for (const address of [
      'http://hooks.pier.invalid',
      'https://localhost',
      'https://127.0.0.1/x',
      'https://10.0.0.4',
      'https://192.168.1.1',
      'https://172.20.0.1',
      'https://169.254.169.254/latest',
      'https://[::1]/',
      'https://2130706433',
      'https://db.internal',
      'https://me:secret@pier.invalid',
      'pier.invalid',
      '',
    ]) {
      expect(isPublicAddress(address), address).toBe(false);
    }
  });

  it('needs something to hear about', () => {
    const webhook = create({
      address: 'https://hooks.pier.invalid',
      topics: ['order.placed'],
    });

    expect(webhookProblem(webhook)).toBeUndefined();
    expect(webhookProblem({ ...webhook, topics: [] })).toBe(
      'Choose what it should hear about',
    );
  });
});
