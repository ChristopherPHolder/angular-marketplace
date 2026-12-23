import { TestBed } from '@angular/core/testing';
import { FormsStore } from '@marketplace/content/forms/data-access';
import { FormRepository } from '@marketplace/entities/form/data-access';
import {
  FormRepositoryFake,
  formMother,
} from '@marketplace/entities/form/testing';
import { provideFormsFakes } from './provide-forms-fakes';

describe(provideFormsFakes, () => {
  it('starts with a few forms', async () => {
    TestBed.configureTestingModule({ providers: [provideFormsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(FormsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideFormsFakes({ forms: [formMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(FormRepositoryFake).getForms()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideFormsFakes()] });
    TestBed.inject(FormRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(FormRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
