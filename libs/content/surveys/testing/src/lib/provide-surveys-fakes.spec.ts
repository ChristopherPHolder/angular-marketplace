import { TestBed } from '@angular/core/testing';
import { SurveysStore } from '@marketplace/content/surveys/data-access';
import { FormRepository } from '@marketplace/entities/form/data-access';
import {
  FormRepositoryFake,
  formMother,
} from '@marketplace/entities/form/testing';
import { provideSurveysFakes } from './provide-surveys-fakes';

describe(provideSurveysFakes, () => {
  it('starts with a few forms', async () => {
    TestBed.configureTestingModule({ providers: [provideSurveysFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SurveysStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSurveysFakes({ forms: [formMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(FormRepositoryFake).getForms()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideSurveysFakes()] });
    TestBed.inject(FormRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(FormRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
