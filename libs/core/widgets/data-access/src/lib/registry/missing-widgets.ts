import { Service } from '@angular/core';
import { ConsoleErrorReporter } from '@marketplace/core/errors/data-access';
import { messageOf } from '@marketplace/core/errors/util';

/** One app is made for every page the server draws, and they all share this. */
const told = new Set<string>();

/**
 * A configuration can name a widget that isn't built yet. Its place stays empty
 * for every visitor, so saying it once is enough, without where in our code it
 * was noticed.
 */
@Service({ autoProvided: false })
export class MissingWidgetsOnce extends ConsoleErrorReporter {
  override report(error: unknown, where: string): void {
    const message = messageOf(error);
    if (!message.startsWith('There is no widget')) {
      super.report(error, where);
    } else if (!told.has(message)) {
      told.add(message);
      console.warn(message);
    }
  }
}
