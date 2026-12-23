import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  FormRepositoryFake,
  formMother,
} from '@marketplace/entities/form/testing';
import {
  SiteSurveysSeed,
  provideSiteSurveysFakes,
} from '@marketplace/field-service/site-surveys/testing';
import { SurveysPendingWidget } from '../surveys-pending-widget/surveys-pending-widget';

describe(SurveysPendingWidget, () => {
  it('shows no more than the market wants', async () => {
    mountSurveysPending({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(formMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountSurveysPending({ label: 'In a tab' });

    await screen.findAllByText(formMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Surveys pending' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountSurveysPending({
      seed: { forms: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No survey waits');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSurveysPending({ seed: { forms: [] } });

    const words = await screen.findByText('No survey waits');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSurveysPending({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountSurveysPending();

    expect(
      (await screen.findAllByText(formMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountSurveysPending({
    seed = {
      forms: formMother.list(4, {
        status: 'open',
        updatedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SiteSurveysSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSiteSurveysFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(FormRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SurveysPendingWidget);
    return repository;
  }
});
