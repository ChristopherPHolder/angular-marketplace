import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { CertificateDisplay } from './certificate-display/certificate-display';
import { CertificateCardLabel } from './certificate-card-label/certificate-card-label';
import { CertificateFilter } from './certificate-filter/certificate-filter';
import { CertificateFormInput } from './certificate-form-input/certificate-form-input';
import { CertificateComparisonCell } from './certificate-comparison-cell/certificate-comparison-cell';
import { CertificateTableCell } from './certificate-table-cell/certificate-table-cell';
import { CertificateSettings } from './certificate-settings/certificate-settings';

const attribute: AttributeDefinition = {
  name: 'certificate',
  label: 'Certificate',
  type: 'certificate',
};

describe('fields/certificate', () => {
  beforeEach(() => {
    vi.useFakeTimers({
      now: new Date('2026-03-10T12:00:00Z'),
      toFake: ['Date'],
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    [
      [
        {
          name: 'Organic',
          issuer: 'Green Label',
          number: 'AT-1',
          validUntil: '2027-01-31',
        },
      ],
      'Organic Green Label AT-1 until Jan 31, 2027',
    ],
    [{ name: 'Organic', validUntil: 'soon' }, 'Organic'],
    ['Organic', 'Organic'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(CertificateDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([[''], [[]], [[{ issuer: 'Green Label' }]], [12], [null]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(CertificateDisplay, [
        {
          name: 'Organic',
          issuer: 'Green Label',
          number: 'AT-1',
          validUntil: '2027-01-31',
        },
      ]);
      await expect
        .poll(read)
        .toBe('Organic Green Label AT-1 until Jan 31, 2027');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    [
      'card label',
      CertificateCardLabel,
      ['Organic', 'Fair trade', 'Vegan'],
      'Organic +2',
    ],
    [
      'table cell',
      CertificateTableCell,
      ['Organic', 'Fair trade'],
      'Organic and Fair trade',
    ],
    [
      'comparison cell',
      CertificateComparisonCell,
      [{ name: 'Organic' }],
      'Organic',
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

  it('says when one has expired', async () => {
    const { value } = show(CertificateDisplay, [
      { name: 'Organic', validUntil: '2026-03-09' },
    ]);
    await screen.findByText('Expired');

    value.set([{ name: 'Organic', validUntil: '2026-03-10' }]);

    await expect.poll(() => screen.queryByText('Expired')).toBeNull();
  });

  it('filters by certificates the market knows', async () => {
    const changed = edit(CertificateFilter, undefined, {
      options: ['Organic', 'Fair trade'],
    });

    await userEvent.click(await screen.findByLabelText('Organic'));
    expect(changed).toHaveBeenLastCalledWith(['Organic']);

    await userEvent.click(screen.getByLabelText('Organic'));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('counts a certificate as soon as it has a name', async () => {
    const changed = edit(CertificateFormInput);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add a certificate' }),
    );
    await userEvent.type(await screen.findByLabelText('Number'), 'AT-1');
    expect(changed).toHaveBeenLastCalledWith(undefined);
    await userEvent.type(screen.getByLabelText('Name'), 'Organic');
    expect(changed).toHaveBeenLastCalledWith([
      { name: 'Organic', number: 'AT-1' },
    ]);

    await userEvent.click(screen.getByRole('button', { name: 'Remove' }));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('lets the market list the certificates it knows', async () => {
    const changed = edit(CertificateSettings);

    await userEvent.type(
      await screen.findByRole('textbox'),
      'Organic,Fair trade{Enter}',
    );

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      options: ['Organic', 'Fair trade'],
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
