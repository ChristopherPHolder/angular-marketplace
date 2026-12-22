import { TestBed } from '@angular/core/testing';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { ConsoleErrorReporter } from './console-error-reporter';
import { provideErrorReporting } from './provide-error-reporting';

describe(ConsoleErrorReporter, () => {
  it('writes the error and where it happened to the console', () => {
    const { reporter, consoleError } = createReporter();
    const error = new Error('No connection');

    reporter.report(error, 'widget listing/details/gallery');

    expect(consoleError).toHaveBeenCalledWith(
      '[widget listing/details/gallery]',
      error,
    );
  });

  it('keeps the newest error first', () => {
    const { reporter, getRecent } = createReporter();

    reporter.report(new Error('No connection'), 'gallery');
    reporter.report('Too slow', 'reviews');

    expect(getRecent()).toMatchObject([
      { message: 'Too slow', where: 'reviews' },
      { message: 'No connection', where: 'gallery' },
    ]);
  });

  it('counts an error that repeats instead of listing it again', () => {
    const { reporter, getRecent } = createReporter();

    reporter.report(new Error('No connection'), 'gallery');
    reporter.report(new Error('No connection'), 'gallery');

    expect(getRecent()).toMatchObject([{ where: 'gallery', times: 2 }]);
  });

  it('forgets the oldest ones', () => {
    const { reporter, getRecent } = createReporter();

    Array.from({ length: 25 }, (_, index) =>
      reporter.report(new Error(`Problem ${index}`), 'gallery'),
    );

    expect(getRecent()).toHaveLength(20);
    expect(getRecent()[0]).toMatchObject({ message: 'Problem 24' });
  });

  function createReporter() {
    const consoleError = vi.spyOn(console, 'error').mockReturnValue();
    onTestFinished(() => consoleError.mockRestore());
    TestBed.configureTestingModule({ providers: [provideErrorReporting()] });
    return {
      consoleError,
      reporter: TestBed.inject(ErrorReporter),
      getRecent: TestBed.inject(ConsoleErrorReporter).recent,
    };
  }
});
