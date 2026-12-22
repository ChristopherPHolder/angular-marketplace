import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { FileDisplay } from './file-display/file-display';
import { FileCardLabel } from './file-card-label/file-card-label';
import { FileFilter } from './file-filter/file-filter';
import { FileFormInput } from './file-form-input/file-form-input';
import { FileComparisonCell } from './file-comparison-cell/file-comparison-cell';
import { FileTableCell } from './file-table-cell/file-table-cell';
import { FileSettings } from './file-settings/file-settings';

const attribute: AttributeDefinition = {
  name: 'file',
  label: 'File',
  type: 'file',
};

describe('fields/file', () => {
  it.each([
    [
      { name: 'Manual.pdf', url: '/files/1', size: 2400000 },
      'Manual.pdfPDF 2.4 MB',
    ],
    ['https://example.com/files/size%20chart.xlsx?v=2', 'size chart.xlsxXLSX'],
    [
      { name: 'hook.stl', url: '/files/1', size: 2400000 },
      'hook.stlSTL 2.4 MBFor 3D printers',
    ],
    ['/models/chair.GLB?v=2', 'chair.GLBGLB For websites and phones'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(FileDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    ['javascript:alert(1)'],
    [{ name: 'Manual.pdf' }],
    ['manual'],
    [12],
    [null],
    [[]],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(FileDisplay, {
      name: 'Manual.pdf',
      url: '/files/1',
      size: 2400000,
    });
    await expect.poll(read).toBe('Manual.pdfPDF 2.4 MB');

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    [
      'card label',
      FileCardLabel,
      { name: 'Manual.pdf', url: '/files/1' },
      'PDF',
    ],
    [
      'table cell',
      FileTableCell,
      { name: 'Manual.pdf', url: '/files/1' },
      'Manual.pdf',
    ],
    [
      'comparison cell',
      FileComparisonCell,
      { name: 'Manual.pdf', url: '/files/1', size: 5000 },
      'PDF 5 kB',
    ],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('filters out listings without one', async () => {
    const changed = edit(FileFilter);

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Only with a file' }),
    );
    expect(changed).toHaveBeenLastCalledWith(true);

    await userEvent.click(
      screen.getByRole('switch', { name: 'Only with a file' }),
    );
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('hands over what somebody chose, for whoever uploads it', async () => {
    const changed = edit(FileFormInput);
    const manual = new File(['12345'], 'manual.pdf', {
      type: 'application/pdf',
    });

    await userEvent.upload(
      await screen.findByLabelText('Choose a file or drop it here'),
      manual,
    );

    expect(changed).toHaveBeenLastCalledWith({
      name: 'manual.pdf',
      url: '',
      size: 5,
      type: 'application/pdf',
      file: manual,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove' }),
    );
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('takes models and nothing else', async () => {
    const changed = edit(FileFormInput, undefined, {
      settings: { models: true },
    });
    const field = await screen.findByLabelText(
      'Choose a 3D model or drop it here',
    );

    fireEvent.drop(field, {
      dataTransfer: { files: [new File(['x'], 'photo.jpg')] },
    });
    await screen.findByRole('alert');
    expect(changed).not.toHaveBeenCalled();

    const hook = new File(['12345'], 'hook.stl');
    await userEvent.upload(field, hook);
    expect(changed).toHaveBeenLastCalledWith({
      name: 'hook.stl',
      url: '',
      size: 5,
      type: 'application/octet-stream',
      file: hook,
    });
    await screen.findByText('For 3D printers');
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('says when a kind of file does not work', async () => {
    const changed = edit(FileFormInput);

    fireEvent.drop(
      await screen.findByLabelText('Choose a file or drop it here'),
      { dataTransfer: { files: [new File(['x'], 'setup.exe')] } },
    );

    await screen.findByRole('alert');
    expect(changed).not.toHaveBeenCalled();
  });

  it('lets the market ask for 3D models', async () => {
    const changed = edit(FileSettings);

    await userEvent.click(await screen.findByLabelText('These are 3D models'));

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      ...{ settings: { models: true } },
    });
  });

  function show(
    component: Type<unknown>,
    start: unknown,
    changes: Partial<AttributeDefinition> = {},
  ) {
    const value = signal(start);
    const { nativeElement } = TestBed.createComponent(component, {
      bindings: [
        inputBinding('attribute', () => ({ ...attribute, ...changes })),
        inputBinding('value', value),
      ],
    });
    const element = nativeElement as HTMLElement;
    return {
      value,
      read: () => element.textContent.replace(/\s+/g, ' ').trim(),
    };
  }

  /** Hands every change back in, as a form does. */
  function edit(
    component: Type<unknown>,
    start?: unknown,
    changes: Partial<AttributeDefinition> = {},
  ) {
    const value = signal(start);
    const changed = vi.fn();
    TestBed.createComponent(component, {
      bindings: [
        inputBinding('attribute', () => ({ ...attribute, ...changes })),
        inputBinding('value', value),
        outputBinding('valueChange', (next) => {
          value.set(next);
          changed(next);
        }),
      ],
    });
    return changed;
  }
});
