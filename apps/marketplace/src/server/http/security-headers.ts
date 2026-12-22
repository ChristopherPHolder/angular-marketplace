import { FastifyReply, FastifyRequest } from 'fastify';

/** For every answer: pages, files and data. */
export async function setSecurityHeaders(
  _request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  reply.headers({
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Permissions-Policy':
      'camera=(self), microphone=(self), geolocation=(self)',
    // No rule for scripts yet: Angular writes some into the page itself.
    'Content-Security-Policy':
      "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'",
  });
}
