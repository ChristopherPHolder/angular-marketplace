import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  FormsSeed,
  provideFormsFakes,
} from '@marketplace/content/forms/testing';
import { formAnswerTitle } from '@marketplace/entities/form-answer/model';
import {
  FormAnswerRepositoryFake,
  formAnswerMother,
} from '@marketplace/entities/form-answer/testing';
import { FormAnswersPage } from '../form-answers-page/form-answers-page';

describe(FormAnswersPage, () => {
  it('shows what there is', async () => {
    const formAnswers = formAnswerMother.list(3, {});
    await openPage({ formAnswers });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Form answers' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(formAnswerTitle(formAnswers[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      formAnswers: [
        formAnswerMother.build({ id: 'demo:1', from: 'Lantern' }),
        formAnswerMother.build({ id: 'demo:2', from: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ formAnswers: formAnswerMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const formAnswers = formAnswerMother.list(1, {});
    await openPage({ formAnswers }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(FormAnswerRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(formAnswerTitle(formAnswers[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = formAnswerMother.list(2);
    await openPage(
      {
        formAnswers: [
          { ...first, status: 'new' },
          { ...second, status: 'read' },
        ],
      },
      '?status=read',
    );

    expect(
      (await screen.findAllByText(formAnswerTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(formAnswerTitle(first))).toEqual([]);
  });

  async function openPage(seed: FormsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideFormsFakes(seed),
        provideRouter(
          [{ path: 'page', component: FormAnswersPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(FormAnswerRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
