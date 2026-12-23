import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { UnsavedWork } from '@marketplace/core/editor/util';
import { ArticleRepositoryFake } from '@marketplace/entities/article/testing';
import {
  ArticleSeed,
  CHOSEN_PICTURE,
  provideRouteId,
} from '@marketplace/content/articles/testing';
import {
  CHOSEN_WIDGET,
  contentPage,
  providePageBuilderFakes,
} from '@marketplace/content/page-builder/testing';
import { PageBuilderPage } from './page-builder-page';

const press = async (name: string | RegExp) =>
  userEvent.click(await screen.findByRole('button', { name }));

const open = async (name: string | RegExp) =>
  userEvent.click(await screen.findByRole('tab', { name }));

describe(PageBuilderPage, () => {
  it('changes the section somebody presses in the page', async () => {
    const { saved } = openPage();

    await press('Edit Section 2');
    await userEvent.type(
      await screen.findByRole('textbox', { name: 'Name' }),
      'Praise',
    );
    await userEvent.selectOptions(
      screen.getByLabelText(/^Arrangement/),
      'Columns',
    );
    await userEvent.click(screen.getByRole('radio', { name: 'Strong' }));
    await press('Save');

    await screen.findByRole('button', { name: 'Saved' });
    expect(saved().body[2]).toMatchObject({
      name: 'Praise',
      arrangement: 'columns',
      ground: 'strong',
    });
    expect(saved().body[0]).toMatchObject({ name: '', arrangement: 'stack' });
  });

  it('adds a section that is ready to be filled in', async () => {
    const { saved } = openPage();

    await press('Add a section');
    const dialog = await screen.findByRole('dialog');
    await userEvent.click(
      within(dialog).getByRole('button', { name: /^Questions and answers/ }),
    );
    await press('Save');

    await expect
      .poll(() => saved().body.map(({ kind }) => kind))
      .toEqual([
        'section',
        'heading',
        'section',
        'heading',
        'questions',
        'section',
        'quote',
      ]);
  });

  it('puts a picture behind a section', async () => {
    const { saved } = openPage();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Picture' }),
    );
    await press('Save');

    await expect
      .poll(() => saved().body[0])
      .toMatchObject({ ground: 'picture', picture: CHOSEN_PICTURE });
  });

  it('fills a section with something from the market', async () => {
    const { saved } = openPage();

    await press('Add a section');
    const dialog = await screen.findByRole('dialog');
    await userEvent.click(
      within(dialog).getByRole('button', { name: /^From the market/ }),
    );
    await press('Choose a widget');
    await press('Save');

    await expect
      .poll(() => saved().body.find(({ kind }) => kind === 'widget'))
      .toMatchObject({ placement: CHOSEN_WIDGET });
  });

  it('takes the last step back', async () => {
    const { unsaved } = openPage();
    await press('Remove How it began');
    expect(unsaved.hasSome()).toBe(true);

    await userEvent.click(screen.getAllByRole('button', { name: 'Undo' })[0]);

    expect(
      await screen.findByRole('button', { name: 'Remove How it began' }),
    ).toBeTruthy();
    expect(unsaved.hasSome()).toBe(false);
  });

  it('publishes the page', async () => {
    const { saved } = openPage();
    await open('Publish');

    await press('Publish now');

    await expect.poll(() => saved().status).toBe('published');
  });

  it('changes where the page is', async () => {
    const { saved } = openPage();
    await open('Page');
    const address = await screen.findByLabelText(/^Address/);

    await userEvent.clear(address);
    await userEvent.type(address, 'who-we-are');
    await press('Save');

    await expect.poll(() => saved().slug).toBe('who-we-are');
  });

  it('leads to the list to start a new one', async () => {
    const { router } = openPage({}, 'new');

    await expect
      .poll(() => router.url)
      .toBe('/wheels/content/page-builder?new=yes');
  });

  it('only shows it to people who can’t build', async () => {
    openPage({ permissions: ['content.page-builder.view'] });

    expect(await screen.findByText('They are great!')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Save' })).toBeNull();
    expect(screen.queryByRole('button', { name: /^Edit/ })).toBeNull();
  });

  function openPage(seed: ArticleSeed = {}, id = 'demo:1') {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: '**', children: [] }]),
        providePageBuilderFakes({ articles: [contentPage()], ...seed }),
        provideRouteId(id),
      ],
    });
    TestBed.createComponent(PageBuilderPage);
    const fake = TestBed.inject(ArticleRepositoryFake);
    return {
      saved: () => fake.getArticles()[0],
      router: TestBed.inject(Router),
      unsaved: TestBed.inject(UnsavedWork),
    };
  }
});
