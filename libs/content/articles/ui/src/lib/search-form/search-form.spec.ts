import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SearchFields } from '@marketplace/content/articles/util';
import { SearchForm } from './search-form';

const FIELDS: SearchFields = {
  title: 'Winter tyres',
  summary: 'When to put them on.',
  body: [],
  slug: 'winter-tyres',
  unlisted: false,
};

describe(SearchForm, () => {
  it('shows the title and the summary until somebody writes others', async () => {
    showForm(FIELDS);

    expect(await screen.findByText('Winter tyres')).toBeTruthy();
    expect(screen.getByText('When to put them on.')).toBeTruthy();
  });

  it('cuts off what a search engine has no room for', async () => {
    showForm({ ...FIELDS, searchTitle: 'Tyres and more '.repeat(6).trim() });

    expect(await screen.findByText(/^Tyres and more .*…$/)).toBeTruthy();
    expect(screen.getByText('89 / 60')).toBeTruthy();
  });

  it('says what somebody wrote', async () => {
    const { changes } = showForm(FIELDS);

    await userEvent.type(
      await screen.findByRole('textbox', { name: /^People search for/ }),
      'tyres',
    );

    expect(changes.at(-1)).toEqual({ keyword: 'tyres' });
  });

  function showForm(fields: SearchFields) {
    const changes: Partial<SearchFields>[] = [];
    TestBed.createComponent(SearchForm, {
      bindings: [
        inputBinding('fields', () => fields),
        inputBinding('market', () => 'Wheels'),
        outputBinding<Partial<SearchFields>>('changed', (change) =>
          changes.push(change),
        ),
      ],
    });
    return { changes };
  }
});
