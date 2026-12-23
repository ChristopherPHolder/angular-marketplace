import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideLanguagesFake } from '@marketplace/core/localization/testing';
import { LayerChange } from '@marketplace/operations/personalisation/util';
import { LayerEditor } from './layer-editor';

describe(LayerEditor, () => {
  it('sends price terms, and takes them back with nothing off', async () => {
    const changes = mount();
    const percent = await screen.findByRole('spinbutton', {
      name: 'Percent off',
    });
    await userEvent.type(percent, '7');
    await userEvent.click(screen.getByRole('button', { name: 'Save prices' }));
    await userEvent.clear(percent);
    await userEvent.click(screen.getByRole('button', { name: 'Save prices' }));

    expect(changes).toEqual([
      { subject: 'prices', values: { percentOff: 7, label: '' } },
      { subject: 'prices', values: undefined },
    ]);
  });

  function mount() {
    const changes: LayerChange[] = [];
    const nothingSet = {};
    TestBed.configureTestingModule({ providers: [provideLanguagesFake({})] });
    TestBed.createComponent(LayerEditor, {
      bindings: [
        inputBinding('values', () => nothingSet),
        outputBinding<LayerChange>('changed', (change) => changes.push(change)),
      ],
    });
    return changes;
  }
});
