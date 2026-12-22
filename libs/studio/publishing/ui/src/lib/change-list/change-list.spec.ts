import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ChangeList } from './change-list';

describe(ChangeList, () => {
  it('shows what was next to what it becomes', async () => {
    mountList([{ what: 'Radius', before: '4px', after: '12px' }]);

    const line = await screen.findByRole('listitem');
    expect(line.textContent).toMatch(/Radius\s+4px\s+12px/);
  });

  it('shows the rest of a long list when asked', async () => {
    mountList(
      Array.from({ length: 9 }, (_, index) => ({
        what: '',
        after: `Module ${index}`,
      })),
    );
    expect(await screen.findAllByRole('listitem')).toHaveLength(6);

    await userEvent.click(screen.getByRole('button', { name: 'Show 3 more' }));

    expect(screen.getAllByRole('listitem')).toHaveLength(9);
  });

  function mountList(lines: readonly object[]) {
    TestBed.configureTestingModule({ providers: [provideMarket()] });
    TestBed.createComponent(ChangeList, {
      bindings: [inputBinding('lines', () => lines)],
    });
  }
});
