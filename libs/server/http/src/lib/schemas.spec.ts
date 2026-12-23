// @vitest-environment node
import Fastify from 'fastify';
import { openObject } from './schemas';

describe('what a form can send', () => {
  it('can be a workflow with conditions', async () => {
    const rules = [{ field: 'total', is: 'more', value: 500 }];
    const definition = { steps: [{ id: 's2', settings: { rules } }] };

    await expect(send({ definition })).resolves.toBe(200);
  });

  it('can’t go on without end', async () => {
    const nested = Array.from({ length: 40 }).reduce(
      (inner: object) => ({ inner }),
      {},
    );

    await expect(send(nested)).resolves.toBe(400);
  });
});

async function send(payload: object): Promise<number> {
  const app = Fastify();
  app.post('/', { schema: { body: openObject } }, async () => ({}));
  const { statusCode } = await app.inject({
    method: 'POST',
    url: '/',
    payload,
  });
  return statusCode;
}
