import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { MessageTemplateRepositoryFake } from '@marketplace/entities/message-template/testing';
import { provideNewslettersFakes } from '@marketplace/marketing/newsletters/testing';
import { WriteANewsletterPage } from '../write-a-newsletter-page/write-a-newsletter-page';

describe(WriteANewsletterPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'In a few words' });
    await fillInForm({
      Name: 'Harbour',
      'Sent when': 'Harbour',
      Subject: 'Harbour',
      Sender: 'Harbour',
      Language: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'The details' });
    await fillInForm({ 'What it is for': 'Order', 'Sent by': 'Email' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the newsletter' }),
    );

    expect(
      await screen.findByText('Saved. It is not sent before you say so.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      TestBed.inject(MessageTemplateRepositoryFake).getMessageTemplates(),
    ).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(
      TestBed.inject(MessageTemplateRepositoryFake).getMessageTemplates(),
    ).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'In a few words' });
    await fillInForm({
      Name: 'Harbour',
      'Sent when': 'Harbour',
      Subject: 'Harbour',
      Sender: 'Harbour',
      Language: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'The details' });
    await fillInForm({ 'What it is for': 'Order', 'Sent by': 'Email' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change In a few words' }),
    );

    await expect
      .poll(() =>
        screen.queryByRole('button', { name: 'Change In a few words' }),
      )
      .toBeNull();
    expect(
      screen.getByRole('heading', { name: 'In a few words' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(MessageTemplateRepositoryFake).refuse(503);
    await screen.findByRole('heading', { name: 'In a few words' });
    await fillInForm({
      Name: 'Harbour',
      'Sent when': 'Harbour',
      Subject: 'Harbour',
      Sender: 'Harbour',
      Language: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'The details' });
    await fillInForm({ 'What it is for': 'Order', 'Sent by': 'Email' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the newsletter' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideNewslettersFakes({ messageTemplates: [] }),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(WriteANewsletterPage);
  }
});
