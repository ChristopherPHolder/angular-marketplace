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
import { StartFromATemplatePage } from '../start-from-a-template-page/start-from-a-template-page';

describe(StartFromATemplatePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Template to use': 'Harbour',
      'New project name': 'Harbour',
      'Start date': '2026-04-02',
    });
    await userEvent.click(await screen.findByRole('button', { name: 'Start' }));

    expect(
      await screen.findByText('The project is created from the template.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'projects/templates/start-from-a-template' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(await screen.findByRole('button', { name: 'Start' }));

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'Template to use': 'Harbour',
      'New project name': 'Harbour',
      'Start date': '2026-04-02',
    });
    await userEvent.click(await screen.findByRole('button', { name: 'Start' }));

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
    TestBed.createComponent(StartFromATemplatePage);
    return api;
  }
});
