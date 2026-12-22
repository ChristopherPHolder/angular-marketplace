import { TestBed } from '@angular/core/testing';
import {
  ConsoleErrorReporter,
  provideErrorReporting,
} from '@marketplace/core/errors/data-access';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { MissingWidgetsOnce } from './missing-widgets';

describe(MissingWidgetsOnce, () => {
  it('says once per process that a widget is missing, in one line', () => {
    const warn = vi.spyOn(console, 'warn').mockReturnValue();
    const missing = new Error('There is no widget "kits/homes/floor-plan"');

    // Two pages, each with an app of its own.
    openApp().report(missing, 'widget kits/homes/floor-plan');
    TestBed.resetTestingModule();
    openApp().report(missing, 'widget kits/homes/floor-plan');

    expect(warn.mock.calls).toEqual([[missing.message]]);
  });

  it('says every time that something else went wrong, and where', () => {
    const say = vi.spyOn(console, 'error').mockReturnValue();
    const broken = new Error('Failed to fetch');
    const reporter = openApp();

    reporter.report(broken, 'widget kits/homes/floor-plan');
    reporter.report(broken, 'widget kits/homes/floor-plan');

    expect(say).toHaveBeenCalledTimes(2);
    expect(say).toHaveBeenCalledWith('[widget kits/homes/floor-plan]', broken);
  });

  function openApp() {
    TestBed.configureTestingModule({
      providers: [
        provideErrorReporting(),
        { provide: ConsoleErrorReporter, useClass: MissingWidgetsOnce },
      ],
    });
    return TestBed.inject(ErrorReporter);
  }
});
