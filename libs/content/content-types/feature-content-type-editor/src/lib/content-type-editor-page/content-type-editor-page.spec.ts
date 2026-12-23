import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideContentTypesFakes } from '@marketplace/content/content-types/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import {
  FormRepositoryFake,
  formMother,
} from '@marketplace/entities/form/testing';
import { ContentTypeEditorPage } from '../content-type-editor-page/content-type-editor-page';

describe(ContentTypeEditorPage, () => {
  it('starts with what is there, and changes it', async () => {
    openPage();
    await expect
      .poll(
        () =>
          (screen.queryByLabelText(/^Name(?!\s*\w)/) as HTMLInputElement | null)
            ?.value,
      )
      .toBe(ONE.name);

    await fillInForm({ Name: 'Something better' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the content type' }),
    );

    expect(
      await screen.findByText(
        'Saved. New content of this type asks for these fields.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(FormRepositoryFake).getForms()).toMatchObject([
      { name: 'Something better' },
    ]);
  });

  it('says so when somebody else was quicker', async () => {
    openPage();
    await screen.findByRole('button', { name: 'Save the content type' });
    TestBed.inject(FormRepositoryFake).refuse(409);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the content type' }),
    );

    expect(
      await screen.findByText(/Somebody changed this in the meantime/),
    ).toBeInstanceOf(HTMLElement);
  });

  const ONE = formMother.build({ id: 'demo:4' });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideContentTypesFakes({ forms: [ONE] }),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: ONE.id })) },
        },
      ],
    });
    TestBed.createComponent(ContentTypeEditorPage);
  }
});
