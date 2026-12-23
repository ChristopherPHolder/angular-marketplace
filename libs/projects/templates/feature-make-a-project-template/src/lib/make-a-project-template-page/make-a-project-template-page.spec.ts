import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideTemplatesFakes } from '@marketplace/projects/templates/testing';
import { MakeAProjectTemplatePage } from '../make-a-project-template-page/make-a-project-template-page';

describe(MakeAProjectTemplatePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Source project': 'Harbour',
      'Template name': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Make the template' }),
    );

    expect(await screen.findByText('The template is saved.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'projects/templates/make-a-project-template' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Make the template' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'Source project': 'Harbour',
      'Template name': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Make the template' }),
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
        provideTemplatesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(MakeAProjectTemplatePage);
    return api;
  }
});
