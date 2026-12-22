import {
  inputBinding,
  outputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  BlockKind,
  ContentBlock,
  fromPlainText,
} from '@marketplace/core/editor/util';
import { Picture } from '@marketplace/core/media/util';
import { BlockEditor, Wanted } from './block-editor';

const START: readonly ContentBlock[] = [
  { id: 'b1', kind: 'heading', title: 'Before winter', level: 2 },
  { id: 'b2', kind: 'text', text: fromPlainText('Oil the chain') },
  { id: 'b3', kind: 'quote', quote: 'It runs', by: 'Milo' },
];
const PICTURE: Picture = { src: '/a.svg', alt: 'A lamp', width: 4, height: 3 };

describe(BlockEditor, () => {
  it('writes in a block without losing the cursor', async () => {
    const { value } = await mount();
    const title = screen.getByRole('textbox', { name: 'Heading' });

    await userEvent.type(title, ' comes');

    expect(value()[0]).toMatchObject({ title: 'Before winter comes' });
    expect(document.activeElement).toBe(title);
  });

  it('finds a block by another word and puts it where it belongs', async () => {
    const { value } = await mount();
    const [first] = screen.getAllByRole('button', { name: 'Add a block here' });

    await userEvent.click(first);
    await userEvent.type(
      await screen.findByRole('combobox', { name: 'What to add' }),
      'faq{Enter}',
    );

    expect(value().map(({ kind }) => kind)).toEqual([
      'heading',
      'questions',
      'text',
      'quote',
    ]);
    await expect
      .poll(() => document.activeElement?.getAttribute('aria-label'))
      .toBe('Question');
  });

  it('only offers what may be used here', async () => {
    await mount({ kinds: ['text', 'heading'] });

    await userEvent.click(
      screen.getByRole('button', { name: 'Add at the top' }),
    );

    const list = await screen.findByRole('listbox', { name: 'Blocks' });
    expect(within(list).getAllByRole('option').length).toBe(2);
  });

  it('moves with the keyboard, and undoes and redoes it', async () => {
    const { value, ids } = await mount();
    await userEvent.click(
      screen.getByRole('textbox', { name: 'What was said' }),
    );

    await userEvent.keyboard('{Alt>}{ArrowUp}{/Alt}');
    expect(ids()).toEqual(['b1', 'b3', 'b2']);

    await userEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(value()).toEqual(START);
    await userEvent.click(screen.getByRole('button', { name: 'Redo' }));
    expect(ids()).toEqual(['b1', 'b3', 'b2']);
  });

  it('turns a block into another kind and keeps the words', async () => {
    const { value } = await mount();
    await openTools(2);

    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Notice' }),
    );

    expect(value()[2]).toMatchObject({ id: 'b3', kind: 'notice' });
    expect(JSON.stringify(value()[2])).toContain('It runs');
  });

  it('removes one', async () => {
    const { ids } = await mount();
    await openTools(1);

    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Remove' }),
    );

    expect(ids()).toEqual(['b1', 'b3']);
  });

  it('asks for a picture and takes the one that was chosen', async () => {
    const { value, wanted } = await mount({
      value: [{ id: 'b1', kind: 'picture', caption: '', width: 'text' }],
    });

    await userEvent.click(
      screen.getByRole('button', { name: 'Choose a picture' }),
    );
    wanted()?.(PICTURE);

    expect(value()[0]).toMatchObject({ picture: PICTURE });
  });

  it('takes over cells from a spreadsheet', async () => {
    const { value } = await mount({
      value: [{ id: 'b1', kind: 'table', caption: '', rows: [[''], ['']] }],
    });
    await userEvent.click(
      screen.getByRole('textbox', { name: 'Name of column 1' }),
    );

    await userEvent.paste('Size\tLength\nS\t40\nM\t50\n');

    expect(value()[0]).toMatchObject({
      rows: [
        ['Size', 'Length'],
        ['S', '40'],
        ['M', '50'],
      ],
    });
  });

  it('can only be read when it is locked', async () => {
    await mount({ disabled: true });

    expect(screen.queryByRole('button', { name: 'Undo' })).toBeNull();
    expect(screen.getByRole('textbox', { name: 'Heading' })).toHaveProperty(
      'disabled',
      true,
    );
  });

  async function openTools(at: number): Promise<void> {
    const rows = screen.getAllByRole('listitem');
    await userEvent.click(
      within(rows[at]).getByRole('button', { name: 'More' }),
    );
  }

  async function mount({
    value: start = START,
    kinds,
    disabled = false,
  }: {
    readonly value?: readonly ContentBlock[];
    readonly kinds?: readonly BlockKind[];
    readonly disabled?: boolean;
  } = {}) {
    const value = signal(start);
    const wanted = signal<Wanted<Picture> | undefined>(undefined);
    const fixture = TestBed.createComponent(BlockEditor, {
      bindings: [
        twoWayBinding('value', value),
        inputBinding('label', () => 'Text of the article'),
        inputBinding('disabled', () => disabled),
        ...(kinds ? [inputBinding('kinds', () => kinds)] : []),
        outputBinding<Wanted<Picture>>('pictureWanted', (use) =>
          wanted.set(use),
        ),
      ],
    });
    await fixture.whenStable();
    return { value, wanted, ids: () => value().map(({ id }) => id) };
  }
});
