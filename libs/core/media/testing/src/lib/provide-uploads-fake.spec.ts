import { TestBed } from '@angular/core/testing';
import { Uploads } from '@marketplace/core/media/data-access';
import { UPLOADED, provideUploadsFake } from './provide-uploads-fake';

describe(provideUploadsFake, () => {
  it('turns a file into a picture at once', async () => {
    TestBed.configureTestingModule({
      providers: [Uploads, provideUploadsFake()],
    });
    const uploads = TestBed.inject(Uploads);

    uploads.add([new File(['pixels'], 'front.jpg', { type: 'image/jpeg' })]);

    await expect.poll(uploads.pictures).toEqual([UPLOADED]);
    expect(uploads.isBusy()).toBe(false);
  });
});
