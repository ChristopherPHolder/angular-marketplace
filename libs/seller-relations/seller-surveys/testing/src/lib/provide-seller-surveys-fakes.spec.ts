import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { FormRepository } from '@marketplace/entities/form/data-access';
import {
  FormRepositoryFake,
  formMother,
} from '@marketplace/entities/form/testing';
import { SellerSurveysStore } from '@marketplace/seller-relations/seller-surveys/data-access';
import { provideSellerSurveysFakes } from './provide-seller-surveys-fakes';

describe(provideSellerSurveysFakes, () => {
  it('starts with a few forms', async () => {
    TestBed.configureTestingModule({
      providers: [provideSellerSurveysFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SellerSurveysStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSellerSurveysFakes({
          forms: [formMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(FormRepositoryFake).getForms()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideSellerSurveysFakes()],
    });
    TestBed.inject(FormRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(FormRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
