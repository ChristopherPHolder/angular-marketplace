import { TestBed } from '@angular/core/testing';
import { MediaStore } from '@marketplace/content/media/data-access';
import { MediaSeed, film, provideMediaFakes } from './provide-media-fakes';

describe(provideMediaFakes, () => {
  it('has a few files, or the ones a test wants', async () => {
    expect(await countWith()).toBe(3);
  });

  it('knows only what the test told it', async () => {
    expect(await countWith([film()])).toBe(1);
  });

  async function countWith(files?: MediaSeed['files']) {
    TestBed.configureTestingModule({
      providers: [provideMediaFakes({ files })],
    });
    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(MediaStore).files(() => ({})),
    );
    await expect.poll(() => page.hasValue()).toBe(true);
    return page.value()?.total;
  }
});
