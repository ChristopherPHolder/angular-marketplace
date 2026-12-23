import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Viewer } from '@marketplace/core/layout/util';
import { ViewerChoice } from './viewer-choice';

describe(ViewerChoice, () => {
  it('draws a preview for somebody else, in a group, on another day', async () => {
    const viewer = signal<Viewer>({});
    TestBed.createComponent(ViewerChoice, {
      bindings: [
        twoWayBinding('viewer', viewer),
        inputBinding('audiences', () => [
          { name: 'regulars', label: 'Regular buyers' },
        ]),
      ],
    });

    await userEvent.click(
      await screen.findByRole('radio', { name: 'A company' }),
    );
    await userEvent.selectOptions(
      screen.getByLabelText('Belongs to'),
      'Regular buyers',
    );
    fireEvent.input(screen.getByLabelText('On this day'), {
      target: { value: '2099-11-27' },
    });
    fireEvent.change(screen.getByLabelText('On this day'));
    expect(viewer()).toEqual({
      who: 'company',
      audiences: ['regulars'],
      at: '2099-11-27T12:00:00.000Z',
    });

    await userEvent.click(screen.getByRole('radio', { name: 'A visitor' }));
    expect(viewer().audiences).toBeUndefined();
    expect(screen.queryByLabelText('Belongs to')).toBeNull();
  });
});
