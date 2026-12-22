import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { StepsOptions } from '../steps-options';
import { StepsSettings } from '../steps-settings/steps-settings';
import { StepsWidget } from '../steps-widget/steps-widget';

describe(StepsWidget, () => {
  it('shows the picture of a step that has one', async () => {
    mountSteps({
      design: 'with-images',
      options: {
        steps: [
          {
            title: 'Pack',
            text: 'In a box.',
            picture: 'data:,',
            shows: 'A box',
          },
          { title: 'Send', text: 'Today.' },
        ],
      },
    });

    expect(await screen.findByAltText('A box')).toBeInstanceOf(HTMLElement);
    expect(screen.getAllByRole('img')).toHaveLength(1);
  });

  it.each(['numbered', 'with-images'])(
    'says what matters as “%s”',
    async (design) => {
      mountSteps({ design });

      expect(
        (await screen.findAllByText('Ask about it')).length,
      ).toBeGreaterThan(0);
    },
  );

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

  function mountSteps(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(StepsWidget);
  }

  function mountSettings(options: Partial<StepsOptions>) {
    const optionsChange = vi.fn<(options: Partial<StepsOptions>) => void>();
    TestBed.createComponent(StepsSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
