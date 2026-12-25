import {
  DestroyRef,
  Signal,
  inject,
  linkedSignal,
  untracked,
} from '@angular/core';

/** An address for a file that is only on this device, for as long as somebody looks at it. */
export function previewOf(file: () => File | undefined): Signal<string> {
  const preview = linkedSignal<File | undefined, string>({
    source: file,
    computation: (chosen, previous) => {
      if (previous?.value) URL.revokeObjectURL(previous.value);
      return chosen ? URL.createObjectURL(chosen) : '';
    },
  });
  inject(DestroyRef).onDestroy(() => {
    const url = untracked(preview);
    if (url) URL.revokeObjectURL(url);
  });
  return preview;
}
