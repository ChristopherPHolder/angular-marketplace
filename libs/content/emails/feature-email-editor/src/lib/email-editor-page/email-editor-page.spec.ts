import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideEmailsFakes } from '@marketplace/content/emails/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import {
  MessageTemplateRepositoryFake,
  messageTemplateMother,
} from '@marketplace/entities/message-template/testing';
import { EmailEditorPage } from '../email-editor-page/email-editor-page';

describe(EmailEditorPage, () => {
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
      await screen.findByRole('button', { name: 'Save the email' }),
    );

    expect(await screen.findByText('Saved.')).toBeInstanceOf(HTMLElement);
    expect(
      TestBed.inject(MessageTemplateRepositoryFake).getMessageTemplates(),
    ).toMatchObject([{ name: 'Something better' }]);
  });

  it('says so when somebody else was quicker', async () => {
    openPage();
    await screen.findByRole('button', { name: 'Save the email' });
    TestBed.inject(MessageTemplateRepositoryFake).refuse(409);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the email' }),
    );

    expect(
      await screen.findByText(/Somebody changed this in the meantime/),
    ).toBeInstanceOf(HTMLElement);
  });

  const ONE = messageTemplateMother.build({ id: 'demo:4' });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideEmailsFakes({ messageTemplates: [ONE] }),
        provideApiClientFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: ONE.id })) },
        },
      ],
    });
    TestBed.createComponent(EmailEditorPage);
  }
});
