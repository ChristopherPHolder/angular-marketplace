import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { FileSender } from '@marketplace/core/media/data-access';
import { Picture } from '@marketplace/core/media/util';

/** What every upload becomes. */
export const UPLOADED: Picture = {
  src: '/media/uploaded.jpg',
  alt: 'Uploaded',
  width: 800,
  height: 600,
};

/** Every file is there at once: `Uploads` turns each into `UPLOADED`. */
export function provideUploadsFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideApiClientFake(),
    {
      provide: FileSender,
      useValue: { send: () => Promise.resolve() } satisfies FileSender,
    },
    provideEnvironmentInitializer(() => {
      inject(ApiClientFake)
        .onPost('media/uploads', { id: '1', url: 'https://media.example/1' })
        .onPost('media/uploads/1/finish', UPLOADED);
    }),
  ]);
}
