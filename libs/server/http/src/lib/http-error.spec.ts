// @vitest-environment node
import fastify from 'fastify';
import { ApiError } from '@marketplace/core/api/util';
import { HttpError, sendError } from './http-error';

describe(sendError, () => {
  it.each([
    ['our own refusal', new HttpError(403, 'Not yours'), 403, 'Not yours'],
    ['what a source may say', new ApiError(409, 'Sold'), 409, 'Sold'],
  ])('passes on %s', async (_what, error, status, message) => {
    const answer = await answerTo(error);

    expect(answer.statusCode).toBe(status);
    expect(answer.json()).toEqual({ message });
  });

  it.each([
    ['a mistake of ours', new Error('password=hunter2 at db.ts:12')],
    ['trouble inside a source', new ApiError(500, 'ORA-00942')],
  ])('keeps the words of %s to itself', async (_what, error) => {
    const answer = await answerTo(error);

    expect(answer.statusCode).toBe(500);
    expect(answer.json()).toEqual({
      message: 'Something went wrong on our side',
    });
  });

  function answerTo(error: Error) {
    const app = fastify();
    app.setErrorHandler(sendError);
    app.get('/', async () => {
      throw error;
    });
    return app.inject('/');
  }
});
