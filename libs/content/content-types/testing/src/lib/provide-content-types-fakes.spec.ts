import { TestBed } from '@angular/core/testing';
import { ContentTypesStore } from '@marketplace/content/content-types/data-access';
import { FormRepository } from '@marketplace/entities/form/data-access';
import {
  FormRepositoryFake,
  formMother,
} from '@marketplace/entities/form/testing';
import { provideContentTypesFakes } from './provide-content-types-fakes';

describe(provideContentTypesFakes, () => {
  it('starts with a few forms', async () => {
    TestBed.configureTestingModule({ providers: [provideContentTypesFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ContentTypesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideContentTypesFakes({
          forms: [formMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(FormRepositoryFake).getForms()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideContentTypesFakes()] });
    TestBed.inject(FormRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(FormRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
