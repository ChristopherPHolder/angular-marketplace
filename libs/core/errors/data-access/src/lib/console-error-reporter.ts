import { Service, signal } from '@angular/core';
import { ErrorReporter, messageOf } from '@marketplace/core/errors/util';

export interface ErrorReport {
  readonly message: string;
  readonly where: string;
  readonly at: Date;
  /** How often the same thing went wrong in a row. */
  readonly times: number;
}

const KEPT = 20;

/** Writes errors to the console, and keeps the last ones for a support page. */
@Service({ autoProvided: false })
export class ConsoleErrorReporter extends ErrorReporter {
  private readonly reports = signal<readonly ErrorReport[]>([]);

  /** Newest first. */
  readonly recent = this.reports.asReadonly();

  report(error: unknown, where: string): void {
    console.error(`[${where}]`, error);
    const message = messageOf(error);
    this.reports.update(([last, ...older]) => {
      const isRepeated = last?.message === message && last.where === where;
      const times = isRepeated ? last.times + 1 : 1;
      const before = last && !isRepeated ? [last, ...older] : older;
      return [{ message, where, at: new Date(), times }, ...before].slice(
        0,
        KEPT,
      );
    });
  }
}
