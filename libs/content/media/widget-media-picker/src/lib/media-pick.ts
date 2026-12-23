import {
  ApplicationRef,
  DOCUMENT,
  EnvironmentInjector,
  createComponent,
  inject,
} from '@angular/core';
import { ActionHandler } from '@marketplace/core/actions/util';
import { MediaPickerDialog } from './media-picker-dialog/media-picker-dialog';

/** Answers `media.pick`: opens the library above the page, until somebody chose. */
export const mediaPick: ActionHandler = async () => {
  const app = inject(ApplicationRef);
  const { body } = inject(DOCUMENT);
  const dialog = createComponent(MediaPickerDialog, {
    environmentInjector: inject(EnvironmentInjector),
  });
  body.append(dialog.location.nativeElement);
  app.attachView(dialog.hostView);
  await new Promise<void>((resolve) =>
    dialog.instance.closed.subscribe(() => resolve()),
  );
  dialog.destroy();
};
