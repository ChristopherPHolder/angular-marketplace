import {
  inputBinding,
  outputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { createEvent, fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  EMPTY_TEXT,
  RichText,
  fromPlainText,
} from '@marketplace/core/editor/util';
import { Picture } from '@marketplace/core/media/util';
import { RichTextEditor } from './rich-text-editor';

describe(RichTextEditor, () => {
  it('turns what is typed into data', async () => {
    const { paper, value } = await mountEditor();

    paper.focus();
    document.getSelection()?.collapse(paper.firstChild);
    await userEvent.keyboard('Bright loft');

    expect(value()).toEqual(fromPlainText('Bright loft'));
  });

  it('formats the selection and undoes it', async () => {
    const { paper, value } = await mountEditor('Bright loft');
    selectText(paper, 'Bright loft', 7, 11);

    await userEvent.click(screen.getByRole('button', { name: 'Bold' }));

    expect(value().lines[0].text.at(-1)).toEqual({ text: 'loft', bold: true });
    await screen.findByRole('button', { name: 'Bold', pressed: true });
    expect(paper.querySelector('strong')?.textContent).toBe('loft');

    await userEvent.keyboard('{Control>}z{/Control}');
    expect(value()).toEqual(fromPlainText('Bright loft'));
  });

  it('turns a line into a list', async () => {
    const { paper, value } = await mountEditor('Quiet\nBright');
    selectText(paper, 'Bright', 0, 0);

    await userEvent.selectOptions(
      screen.getByRole('combobox', { name: 'Kind of text' }),
      'bullet',
    );

    expect(value().lines.map(({ kind }) => kind)).toEqual([
      'paragraph',
      'bullet',
    ]);
    expect(paper.querySelector('ul > li')?.textContent).toBe('Bright');
  });

  it('links to a website, but not to something that runs', async () => {
    const { paper, value } = await mountEditor('Size guide');
    selectText(paper, 'Size guide', 0, 10);

    await userEvent.click(screen.getByRole('button', { name: 'Link' }));
    const address = await screen.findByLabelText('Address of the link');
    await userEvent.type(address, 'javascript:steal(){Enter}');
    await screen.findByRole('alert');
    await userEvent.clear(address);
    await userEvent.type(address, 'shop.example{Enter}');

    expect(value().lines[0].text).toEqual([
      { text: 'Size guide', link: 'https://shop.example' },
    ]);
  });

  it('pastes words and structure, and nothing that runs', async () => {
    const { paper, value } = await mountEditor('Hello ');
    selectText(paper, 'Hello ', 6, 6);

    pasteHtml(
      paper,
      `<style>p { color: red }</style><p onclick="steal()">big <b>world</b></p>
       <ul><li>One</li><li><a href="javascript:steal()">Two</a></li></ul>
       <img src="https://elsewhere.example/x.png"><script>steal()</script>`,
    );

    expect(value().lines).toEqual([
      {
        kind: 'paragraph',
        text: [{ text: 'Hello big ' }, { text: 'world', bold: true }],
      },
      { kind: 'bullet', text: [{ text: 'One' }] },
      { kind: 'bullet', text: [{ text: 'Two' }] },
    ]);
  });

  it('puts a picture into the text once the page has one', async () => {
    const { paper, value } = await mountEditor('Look');
    selectText(paper, 'Look', 4, 4);

    await userEvent.click(screen.getByRole('button', { name: 'Picture' }));

    expect(value().lines.map(({ kind }) => kind)).toEqual([
      'paragraph',
      'picture',
      'paragraph',
    ]);
    // Typing reads the page again, and must not lose it.
    fireEvent.input(paper);
    expect(value().lines[1].picture).toEqual(loft);
  });

  const loft: Picture = {
    src: '/media/loft.jpg',
    alt: 'Loft',
    width: 800,
    height: 600,
  };

  async function mountEditor(text = '') {
    const value = signal<RichText>(text ? fromPlainText(text) : EMPTY_TEXT);
    TestBed.createComponent(RichTextEditor, {
      bindings: [
        inputBinding('label', () => 'Description'),
        inputBinding('withPictures', () => true),
        twoWayBinding('value', value),
        outputBinding<(picture: Picture) => void>('pictureWanted', (use) =>
          use(loft),
        ),
      ],
    });
    const paper = await screen.findByRole('textbox', { name: 'Description' });
    await expect.poll(() => paper.children.length).toBeGreaterThan(0);
    return { value, paper };
  }

  function selectText(
    paper: HTMLElement,
    text: string,
    from: number,
    to: number,
  ) {
    const node = Array.from(paper.children).find(
      ({ textContent }) => textContent === text,
    )?.firstChild;
    if (!node) throw new Error(`"${text}" isn't in the editor`);
    paper.focus();
    document.getSelection()?.setBaseAndExtent(node, from, node, to);
    fireEvent.pointerUp(paper);
  }

  /** jsdom has no clipboard that carries HTML. */
  function pasteHtml(paper: HTMLElement, html: string) {
    const event = createEvent.paste(paper);
    Object.defineProperty(event, 'clipboardData', {
      value: { getData: (type: string) => (type === 'text/html' ? html : '') },
    });
    fireEvent(paper, event);
  }
});
