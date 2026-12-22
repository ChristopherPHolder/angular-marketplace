import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { ModelFileDisplay } from './model-file-display/model-file-display';
import { ModelFileCardLabel } from './model-file-card-label/model-file-card-label';
import { ModelFileFilter } from './model-file-filter/model-file-filter';
import { ModelFileFormInput } from './model-file-form-input/model-file-form-input';
import { ModelFileComparisonCell } from './model-file-comparison-cell/model-file-comparison-cell';
import { ModelFileTableCell } from './model-file-table-cell/model-file-table-cell';
import { ModelFileSettings } from './model-file-settings/model-file-settings';

const attribute: AttributeDefinition = {
  name: 'model-file',
  label: 'Model file',
  type: 'model-file',
};

describe('fields/model-file', () => {
  it.each([
    [
      { name: 'hook.stl', url: '/files/1', size: 2400000 },
      'STLhook.stl2.4 MBFor 3D printers',
    ],
    ['/models/chair.GLB?v=2', 'GLBchair.GLBFor websites and phones'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(ModelFileDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    [{ name: 'photo.jpg', url: '/files/1' }],
    [{ name: 'hook.stl' }],
    ['javascript:alert(1)//hook.stl'],
    [12],
    [null],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(ModelFileDisplay, {
      name: 'hook.stl',
      url: '/files/1',
      size: 2400000,
    });
    await expect.poll(read).toBe('STLhook.stl2.4 MBFor 3D printers');

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    [
      'card label',
      ModelFileCardLabel,
      { name: 'hook.stl', url: '/files/1' },
      'STL',
    ],
    [
      'table cell',
      ModelFileTableCell,
      { name: 'hook.stl', url: '/files/1' },
      'STL',
    ],
    [
      'comparison cell',
      ModelFileComparisonCell,
      { name: 'hook.stl', url: '/files/1', size: 5000 },
      'STL 5 kB',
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

  it('saves the file under its name', async () => {
    show(ModelFileDisplay, { name: 'hook.stl', url: '/files/1' });

    const link = await screen.findByRole<HTMLAnchorElement>('link', {
      name: 'hook.stl',
    });
    expect(link.download).toBe('hook.stl');
  });

  it('filters out listings without one', async () => {
    const changed = edit(ModelFileFilter);

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Only with a 3D model' }),
    );
    expect(changed).toHaveBeenLastCalledWith(true);

    await userEvent.click(
      screen.getByRole('switch', { name: 'Only with a 3D model' }),
    );
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('takes models and nothing else', async () => {
    const changed = edit(ModelFileFormInput);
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
      file: hook,
    });
    await screen.findByText('For 3D printers');
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(ModelFileSettings);

    await userEvent.click(
      await screen.findByLabelText('Let people filter by it'),
    );
    await userEvent.click(screen.getByLabelText('Show it on cards'));

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      filter: 'yes-no',
      onCard: true,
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
