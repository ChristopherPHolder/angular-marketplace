import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Article } from '@marketplace/entities/article/model';
import { articleMother } from '@marketplace/entities/article/testing';
import { PublishStep } from '@marketplace/content/articles/util';
import { PublishPanel } from './publish-panel';

const press = async (name: string) =>
  userEvent.click(await screen.findByRole('button', { name }));

describe(PublishPanel, () => {
  it('has nothing to publish when everything is online', async () => {
    showPanel({ status: 'published', changes: undefined });

    expect(
      await screen.findByRole('button', { name: 'Everything is online' }),
    ).toHaveProperty('disabled', true);
  });

  it('publishes changes to what people read already', async () => {
    const { steps } = showPanel({ status: 'published' }, { changed: true });

    await press('Publish the changes');

    expect(steps).toEqual([{ to: 'published' }]);
  });

  it('takes it offline', async () => {
    const { steps } = showPanel({ status: 'published' });

    await press('Take it offline');

    expect(steps).toEqual([{ to: 'archived' }]);
  });

  it('waits for somebody else to approve it', async () => {
    showPanel({ status: 'draft', stage: 'review' }, { canPublish: false });

    expect(
      await screen.findByText('Somebody has to look at it first.'),
    ).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Publish now' })).toBeNull();
  });

  it('brings one back from the archive as a draft', async () => {
    const { steps } = showPanel({ status: 'archived' });

    await press('Make it a draft again');

    expect(steps).toEqual([{ to: 'draft' }]);
  });

  function showPanel(
    article: Partial<Article>,
    { changed = false, canPublish = true } = {},
  ) {
    const steps: PublishStep[] = [];
    const shown = articleMother.build({ changes: undefined, ...article });
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    TestBed.createComponent(PublishPanel, {
      bindings: [
        inputBinding('article', () => shown),
        inputBinding('changed', () => changed),
        inputBinding('canWrite', () => true),
        inputBinding('canPublish', () => canPublish),
        outputBinding<PublishStep>('taken', (step) => steps.push(step)),
      ],
    });
    return { steps };
  }
});
