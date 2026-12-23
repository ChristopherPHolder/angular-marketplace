import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { providePrintFakes } from '@marketplace/content/print/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import {
  DocumentRepositoryFake,
  documentMother,
} from '@marketplace/entities/document/testing';
import { PrintEditorPage } from '../print-editor-page/print-editor-page';

describe(PrintEditorPage, () => {
  it('starts with what is there, and changes it', async () => {
    openPage();
    await expect
      .poll(
        () =>
          (
            screen.queryByLabelText(
              /^Title(?!\s*\w)/,
            ) as HTMLInputElement | null
          )?.value,
      )
      .toBe(ONE.title);

    await fillInForm({ Title: 'Something better' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the layout' }),
    );

    expect(await screen.findByText('Saved.')).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(DocumentRepositoryFake).getDocuments()).toMatchObject(
      [{ title: 'Something better' }],
    );
  });

  it('says so when somebody else was quicker', async () => {
    openPage();
    await screen.findByRole('button', { name: 'Save the layout' });
    TestBed.inject(DocumentRepositoryFake).refuse(409);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the layout' }),
    );

    expect(
      await screen.findByText(/Somebody changed this in the meantime/),
    ).toBeInstanceOf(HTMLElement);
  });

  const ONE = documentMother.build({ id: 'demo:4' });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        providePrintFakes({ documents: [ONE] }),
        provideApiClientFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: ONE.id })) },
        },
      ],
    });
    TestBed.createComponent(PrintEditorPage);
  }
});
