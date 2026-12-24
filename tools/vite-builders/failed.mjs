/** Nx doesn't show the `error` of a builder, and `ng` doesn't show what is logged twice. */
export function failed(error, context) {
  context.logger.error(error.stack ?? String(error));
  return { success: false };
}
