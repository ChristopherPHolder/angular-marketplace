import {
  ApplicationRef,
  DOCUMENT,
  EnvironmentInjector,
  createComponent,
  inject,
} from '@angular/core';
import { ActionHandler } from '@marketplace/core/actions/util';
import { WidgetPickDialog } from './widget-pick-dialog/widget-pick-dialog';

/** Answers `widget.pick`: opens all widgets above the page, until somebody chose. */
export const widgetPick: ActionHandler = async () => {
  const app = inject(ApplicationRef);
  const { body } = inject(DOCUMENT);
  const dialog = createComponent(WidgetPickDialog, {
    environmentInjector: inject(EnvironmentInjector),
  });
  body.append(dialog.location.nativeElement);
  app.attachView(dialog.hostView);
  await new Promise<void>((resolve) =>
    dialog.instance.closed.subscribe(() => resolve()),
  );
  dialog.destroy();
};
