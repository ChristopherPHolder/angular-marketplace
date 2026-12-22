import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ContentsListOptions } from '../contents-list-options';
import { ContentsListSettings } from '../contents-list-settings/contents-list-settings';
import { ContentsListWidget } from '../contents-list-widget/contents-list-widget';

describe(ContentsListWidget, () => {
  it('leads to the block with that heading', async () => {
    mountContentsList({ options: { headings: ['Sizes & fit'] } });

    expect(
      await screen.findByRole('link', { name: 'Sizes & fit' }),
    ).toHaveProperty('hash', '#sizes-fit');
  });

  it('says what matters', async () => {
    mountContentsList();

    expect((await screen.findAllByText('Good to know')).length).toBeGreaterThan(
      0,
    );
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountContentsList(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ContentsListWidget);
  }

  function mountSettings(options: Partial<ContentsListOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<ContentsListOptions>) => void>();
    TestBed.createComponent(ContentsListSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
