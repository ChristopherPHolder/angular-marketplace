import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { UnsavedWork } from '@marketplace/core/editor/util';
import { ArticleRepositoryFake } from '@marketplace/entities/article/testing';
import {
  ArticleSeed,
  CHOSEN_PICTURE,
  article,
  provideArticleFakes,
  provideRouteId,
} from '@marketplace/content/articles/testing';
import { ArticleEditorPage } from './article-editor-page';

const press = async (name: string) =>
  userEvent.click(await screen.findByRole('button', { name }));

const open = async (name: string | RegExp) =>
  userEvent.click(await screen.findByRole('tab', { name }));

describe(ArticleEditorPage, () => {
  it('saves what somebody wrote', async () => {
    const { fake, unsaved } = openPage();
    const title = await screen.findByRole('textbox', { name: 'Title' });
    expect(screen.getByRole('button', { name: 'Save' })).toHaveProperty(
      'disabled',
      true,
    );

    await userEvent.clear(title);
    await userEvent.type(title, 'Winter wheels');
    expect(unsaved.hasSome()).toBe(true);
    await userEvent.keyboard('{Control>}s{/Control}');

    await screen.findByRole('button', { name: 'Saved' });
    expect(fake.getArticles()[0].title).toBe('Winter wheels');
    expect(unsaved.hasSome()).toBe(false);
  });

  it('takes a picture from the library', async () => {
    const { fake } = openPage();

    await press('Add a picture for the top');
    await press('Save');

    await expect
      .poll(() => fake.getArticles()[0].picture)
      .toEqual(CHOSEN_PICTURE);
  });

  it('publishes what is in front of somebody, saved or not', async () => {
    const { fake } = openPage();
    const summary = await screen.findByRole('textbox', { name: 'Summary' });

    await userEvent.type(summary, ' Before the first snow.');
    await press('Publish now');

    await expect.poll(() => fake.getArticles()[0].status).toBe('published');
    expect(fake.getArticles()[0].summary).toMatch(/first snow\.$/);
    expect(
      await screen.findByRole('button', { name: 'Everything is online' }),
    ).toHaveProperty('disabled', true);
  });

  it('keeps a text offline while something is missing', async () => {
    openPage({ articles: [article({ title: 'Winter', body: [] })] });

    expect(
      await screen.findByRole('button', { name: 'Publish now' }),
    ).toHaveProperty('disabled', true);
    await open(/^Checks/);
    expect(
      await screen.findByRole('heading', { name: 'Before it goes online' }),
    ).toBeTruthy();
  });

  it('asks somebody else in a market with approvals', async () => {
    const { fake } = openPage({ modules: ['content/approvals'] });

    await press('Ask for approval');

    await screen.findByText('Somebody has to look at it first.');
    expect(fake.getArticles()[0]).toMatchObject({
      status: 'draft',
      stage: 'review',
    });
  });

  it('schedules it', async () => {
    const { fake } = openPage();
    const moment = await screen.findByLabelText('Or later');
    expect(screen.getByRole('button', { name: 'Schedule' })).toHaveProperty(
      'disabled',
      true,
    );

    await userEvent.type(moment, '2099-10-01T08:30');
    await press('Schedule');

    await expect
      .poll(() => fake.getArticles()[0])
      .toMatchObject({
        status: 'scheduled',
        publishAt: new Date('2099-10-01T08:30').toISOString(),
      });
  });

  it('takes the address from the title', async () => {
    const { fake } = openPage({ articles: [article({ slug: 'old' })] });
    await open('Details');

    await press('Take it from the title');
    await press('Save');

    await expect.poll(() => fake.getArticles()[0].slug).toBe('winter-tyres');
  });

  it('shows how it looks in a list of results', async () => {
    openPage();
    await open('Search');

    await userEvent.type(
      await screen.findByLabelText(/^Title in results/),
      'Tyres for the winter',
    );

    expect(await screen.findByText('Tyres for the winter')).toBeTruthy();
    expect(screen.getByText('20 / 60')).toBeTruthy();
  });

  it('shows it as people will read it', async () => {
    openPage();

    await press('Preview');

    const dialog = await screen.findByRole('dialog');
    expect(
      await within(dialog).findByRole('heading', { name: 'In October' }),
    ).toBeTruthy();
  });

  it('leads to the list to start a new one', async () => {
    const { router } = openPage({}, 'new');

    await expect
      .poll(() => router.url)
      .toBe('/wheels/content/articles?new=yes');
  });

  it('shows it to people who can’t write, and nothing to change it', async () => {
    openPage({ permissions: ['content.articles.view'] });

    expect(
      await screen.findByRole('textbox', { name: 'Title' }),
    ).toHaveProperty('readOnly', true);
    expect(screen.queryByRole('button', { name: 'Save' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Publish now' })).toBeNull();
  });

  function openPage(seed: ArticleSeed = {}, id = 'demo:1') {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: '**', children: [] }]),
        provideArticleFakes(seed),
        provideRouteId(id),
      ],
    });
    TestBed.createComponent(ArticleEditorPage);
    return {
      fake: TestBed.inject(ArticleRepositoryFake),
      router: TestBed.inject(Router),
      unsaved: TestBed.inject(UnsavedWork),
    };
  }
});
