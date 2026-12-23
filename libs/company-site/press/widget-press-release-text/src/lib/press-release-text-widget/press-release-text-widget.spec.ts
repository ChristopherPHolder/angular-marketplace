import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  providePressFakes,
  releaseWith,
} from '@marketplace/company-site/press/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { ArticleRepositoryFake } from '@marketplace/entities/article/testing';
import { PressReleaseTextWidget } from './press-release-text-widget';

describe(PressReleaseTextWidget, () => {
  it('tells all of it, and who the company is', async () => {
    mountRelease();

    expect(
      await screen.findByRole('heading', { level: 1, name: 'A bridge' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Before you start')).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('heading', { name: 'About Tidewater' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('lets people copy the whole text', async () => {
    const user = userEvent.setup();
    mountRelease();

    await user.click(
      await screen.findByRole('button', { name: 'Copy the text' }),
    );

    expect(
      await screen.findByText('Copied. Use it as it is, or shorten it.'),
    ).toBeInstanceOf(HTMLElement);
    const copied = await navigator.clipboard.readText();
    expect(copied).toContain('A bridge');
    expect(copied).toContain('Before you start');
  });

  it('says so when it is gone', async () => {
    mountRelease('demo:404');

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  function mountRelease(articleId = 'demo:1') {
    TestBed.configureTestingModule({
      providers: [
        providePressFakes(),
        provideWidget({ context: { articleId } }),
      ],
    });
    TestBed.inject(ArticleRepositoryFake).setArticles([
      releaseWith({ id: 'demo:1', title: 'A bridge' }),
    ]);
    TestBed.createComponent(PressReleaseTextWidget);
  }
});
