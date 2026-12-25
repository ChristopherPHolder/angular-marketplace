import { TestBed } from '@angular/core/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { TopicsWidget } from './topics-widget';

describe(TopicsWidget, () => {
  it('opens what somebody wants to read', async () => {
    mountTopics({ as: 'accordion' });
    const heading = await screen.findByText('Returns');

    await userEvent.click(heading);

    await expect.poll(() => heading.closest('details')?.open).toBe(true);
  });

  it('has a box with a heading for each', async () => {
    mountTopics({ as: 'boxes' });

    expect(
      (await screen.findAllByRole('heading', { level: 3 })).map(
        ({ textContent }) => textContent,
      ),
    ).toEqual(['Payment', 'Returns']);
  });

  function mountTopics(options: object) {
    const topics = [
      { title: 'Payment', text: 'We keep the money until all is well.' },
      { title: 'Returns', text: 'Within thirty days.' },
    ];
    TestBed.configureTestingModule({
      providers: [provideWidget({ options: { topics, ...options } })],
    });
    TestBed.createComponent(TopicsWidget);
  }
});
